/// <reference types="google.maps" />
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  InfoWindow,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  BookOpen,
  Compass,
  ExternalLink,
  LocateFixed,
  MapPin,
  Navigation,
  Route as RouteIcon,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const DHAKA_CENTER = { lat: 23.7336, lng: 90.3928 };

type TravelModeOption = 'DRIVING' | 'TRANSIT' | 'WALKING';

interface PlaceEntry {
  id: string;
  name: string;
  address: string;
  position: { lat: number; lng: number };
  rating?: number | null;
  ratingCount?: number | null;
  websiteURI?: string | null;
  isOpenNow?: boolean | null;
  placeRef: google.maps.places.Place;
}

interface RouteSummary {
  distanceMeters: number;
  durationMillis: number;
  destinationName: string;
  travelMode: TravelModeOption;
}

const STUDY_HUB_QUERIES: Array<{ label: string; query: string }> = [
  { label: 'Universities', query: 'Public Universities in Dhaka Bangladesh' },
  { label: 'Libraries', query: 'Public & Central Libraries in Dhaka Bangladesh' },
  { label: 'HSC Colleges', query: 'Science & HSC Colleges in Dhaka Bangladesh' },
  { label: 'Book Markets', query: 'Nilkhet Book Market & Bookstores Dhaka' },
  { label: 'Study Cafes', query: 'Quiet Study Cafes in Dhaka Bangladesh' },
  { label: 'Exam Centers', query: 'Education Board & Exam Centers Dhaka Bangladesh' },
];

function isQuotaError(err: unknown): boolean {
  if (!err) return false;
  const obj = err as { status?: unknown; code?: unknown; message?: unknown };
  if (obj.status === 429) return true;
  if (obj.status === 'RESOURCE_EXHAUSTED' || obj.status === 'OVER_QUERY_LIMIT') return true;
  if (obj.code === 'RESOURCE_EXHAUSTED' || obj.code === 429) return true;
  const msg = String(obj.message ?? err);
  return /OverQuotaMapError|QuotaExceededError|RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|\b429\b/i.test(
    msg
  );
}

function notifyQuotaExceeded() {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
}

function AdvancedMarkerWithRef({
  position,
  title,
  zIndex,
  onMarkerClick,
  children,
}: {
  position: google.maps.LatLngLiteral;
  title?: string;
  zIndex?: number;
  onMarkerClick: (marker: google.maps.marker.AdvancedMarkerElement) => void;
  children: ReactNode;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <AdvancedMarker
      ref={markerRef}
      position={position}
      title={title}
      zIndex={zIndex}
      onClick={() => {
        if (marker) {
          onMarkerClick(marker);
        }
      }}
    >
      {children}
    </AdvancedMarker>
  );
}

function useAutocompleteSuggestions(inputString: string) {
  const placesLib = useMapsLibrary('places');
  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!placesLib) return;
    const trimmed = inputString.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
        if (!sessionTokenRef.current) {
          sessionTokenRef.current = new AutocompleteSessionToken();
        }
        setIsLoading(true);
        const res = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
          input: trimmed,
          sessionToken: sessionTokenRef.current,
          includedRegionCodes: ['bd'],
        });
        if (!cancelled) {
          setSuggestions(res?.suggestions ?? []);
        }
      } catch (err) {
        if (isQuotaError(err)) {
          notifyQuotaExceeded();
        }
        if (!cancelled) {
          setSuggestions([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }, 260);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [placesLib, inputString]);

  const resetSession = useCallback(() => {
    sessionTokenRef.current = null;
    setSuggestions([]);
  }, []);

  return { suggestions, isLoading, resetSession };
}

function CampusMapWorkspace() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const coreLib = useMapsLibrary('core');
  const apiStatus = useApiLoadingStatus();

  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState(STUDY_HUB_QUERIES[0].label);
  const [places, setPlaces] = useState<PlaceEntry[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const [selectedPlace, setSelectedPlace] = useState<PlaceEntry | null>(null);
  const [selectedMarker, setSelectedMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState('');

  const [routeDestination, setRouteDestination] = useState<PlaceEntry | null>(null);
  const [travelMode, setTravelMode] = useState<TravelModeOption>('DRIVING');
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState('');
  const [routeSummary, setRouteSummary] = useState<RouteSummary | null>(null);

  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const initialLoadedRef = useRef(false);

  const { suggestions, isLoading: autocompleteLoading, resetSession } =
    useAutocompleteSuggestions(searchText);

  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE || apiStatus === APILoadingStatus.FAILED) {
      setSearchError(
        'Google Maps could not finish loading. Check your internet connection or API quota.'
      );
    }
  }, [apiStatus]);

  const mapPlaceInstanceToEntry = useCallback(
    (place: google.maps.places.Place): PlaceEntry | null => {
      if (!place.location) return null;
      const lat =
        typeof place.location.lat === 'function' ? place.location.lat() : Number(place.location.lat);
      const lng =
        typeof place.location.lng === 'function' ? place.location.lng() : Number(place.location.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

      let openStatus: boolean | null = null;
      try {
        const hours = place.regularOpeningHours as
          | { isOpen?: () => boolean | undefined }
          | undefined;
        if (hours && typeof hours.isOpen === 'function') {
          const v = hours.isOpen();
          if (typeof v === 'boolean') openStatus = v;
        }
      } catch {
        openStatus = null;
      }

      return {
        id: place.id || `${lat.toFixed(5)}_${lng.toFixed(5)}`,
        name: place.displayName || 'Study Location',
        address: place.formattedAddress || 'Bangladesh',
        position: { lat, lng },
        rating: place.rating ?? null,
        ratingCount: place.userRatingCount ?? null,
        websiteURI: place.websiteURI ?? null,
        isOpenNow: openStatus,
        placeRef: place,
      };
    },
    []
  );

  const runTextSearch = useCallback(
    async (query: string, categoryLabel?: string) => {
      if (!placesLib || !query.trim()) return;
      if (categoryLabel) setActiveCategory(categoryLabel);
      setSearching(true);
      setSearchError('');
      setInfoOpen(false);
      setSelectedMarker(null);

      try {
        const request: google.maps.places.SearchByTextRequest & {
          internalUsageAttributionIds?: string[];
        } = {
          textQuery: query.trim(),
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'rating',
            'userRatingCount',
            'websiteURI',
            'regularOpeningHours',
          ],
          locationBias: userLocation ?? DHAKA_CENTER,
          language: 'en',
          region: 'BD',
          maxResultCount: 10,
          useStrictTypeFiltering: false,
          internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
        };

        const response = await placesLib.Place.searchByText(request);
        const rawPlaces = response?.places ?? [];
        const mapped = rawPlaces
          .map((p) => mapPlaceInstanceToEntry(p))
          .filter((item): item is PlaceEntry => Boolean(item));

        setPlaces(mapped);

        if (mapped.length === 0) {
          setSelectedPlace(null);
          setSearchError('No matching campus, library, or study hub found. Try a broader query.');
          return;
        }

        setSelectedPlace(mapped[0]);
        if (map && coreLib) {
          const bounds = new coreLib.LatLngBounds();
          mapped.forEach((m) => bounds.extend(m.position));
          map.fitBounds(bounds, 48);
        } else if (map) {
          map.panTo(mapped[0].position);
        }
      } catch (err) {
        if (isQuotaError(err)) {
          notifyQuotaExceeded();
        }
        setSearchError(
          err instanceof Error
            ? err.message
            : 'Unable to load study places right now. Please try again.'
        );
      } finally {
        setSearching(false);
      }
    },
    [placesLib, userLocation, mapPlaceInstanceToEntry, map, coreLib]
  );

  useEffect(() => {
    if (!placesLib || initialLoadedRef.current) return;
    initialLoadedRef.current = true;
    void runTextSearch(STUDY_HUB_QUERIES[0].query, STUDY_HUB_QUERIES[0].label);
  }, [placesLib, runTextSearch]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;
      setSearching(true);
      setSearchError('');
      try {
        const place = suggestion.placePrediction.toPlace();
        await place.fetchFields({
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'viewport',
            'rating',
            'userRatingCount',
            'websiteURI',
            'svgIconMaskURI',
            'iconBackgroundColor',
          ],
        });
        resetSession();
        const entry = mapPlaceInstanceToEntry(place);
        if (!entry) {
          setSearchError('Selected place has no map coordinates.');
          return;
        }
        setSearchText(entry.name);
        setPlaces((prev) => {
          const withoutDup = prev.filter((item) => item.id !== entry.id);
          return [entry, ...withoutDup].slice(0, 12);
        });
        setSelectedPlace(entry);
        setInfoOpen(false);
        if (map) {
          if (place.viewport) {
            map.fitBounds(place.viewport);
          } else {
            map.panTo(entry.position);
            map.setZoom(15);
          }
        }
      } catch (err) {
        if (isQuotaError(err)) {
          notifyQuotaExceeded();
        }
        setSearchError(
          err instanceof Error ? err.message : 'Could not load details for that location.'
        );
      } finally {
        setSearching(false);
      }
    },
    [placesLib, resetSession, mapPlaceInstanceToEntry, map]
  );

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    resetSession();
    void runTextSearch(searchText, 'Custom Search');
  };

  const handleUseMyLocation = () => {
    if (!('geolocation' in navigator)) {
      setLocationNotice('Geolocation is not supported in this browser.');
      return;
    }
    setLocating(true);
    setLocationNotice('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(coords);
        setLocating(false);
        setLocationNotice('GPS location locked for distance & routing.');
        if (map) {
          map.panTo(coords);
          map.setZoom(13);
        }
      },
      () => {
        setLocating(false);
        setLocationNotice(
          'Location permission unavailable — using central Dhaka as fallback origin.'
        );
      },
      { enableHighAccuracy: true, timeout: 10_000 }
    );
  };

  const clearRoute = useCallback(() => {
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];
    setRouteSummary(null);
    setRouteDestination(null);
    setRouteError('');
  }, []);

  useEffect(() => {
    if (!routesLib || !map || !routeDestination) return;

    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];
    setRouteLoading(true);
    setRouteError('');

    const originCoords = userLocation ?? DHAKA_CENTER;
    const request = {
      origin: originCoords,
      destination: routeDestination.position,
      travelMode,
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'legs'],
    };

    let cancelled = false;
    (
      routesLib.Route as unknown as {
        computeRoutes: (req: unknown) => Promise<{
          routes?: Array<{
            createPolylines?: () => google.maps.Polyline[];
            viewport?: google.maps.LatLngBounds;
            distanceMeters?: number;
            durationMillis?: number;
          }>;
        }>;
      }
    )
      .computeRoutes(request)
      .then((res) => {
        if (cancelled) return;
        setRouteLoading(false);
        const primaryRoute = res?.routes?.[0];
        if (!primaryRoute) {
          setRouteError('No route found between origin and selected study hub.');
          setRouteSummary(null);
          return;
        }

        if (typeof primaryRoute.createPolylines === 'function') {
          const newLines = primaryRoute.createPolylines();
          newLines.forEach((line) => {
            line.setOptions({
              strokeColor: '#7c3aed',
              strokeOpacity: 0.9,
              strokeWeight: 6,
            });
            line.setMap(map);
          });
          polylinesRef.current = newLines;
        }

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport, 56);
        }

        setRouteSummary({
          distanceMeters: primaryRoute.distanceMeters ?? 0,
          durationMillis: primaryRoute.durationMillis ?? 0,
          destinationName: routeDestination.name,
          travelMode,
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setRouteLoading(false);
        if (isQuotaError(err)) {
          notifyQuotaExceeded();
        }
        setRouteError(
          err instanceof Error ? err.message : 'Unable to calculate route for this travel mode.'
        );
      });

    return () => {
      cancelled = true;
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, [routesLib, map, routeDestination, travelMode, userLocation]);

  const sortedPlaces = useMemo(
    () => [...places].sort((a, b) => b.position.lat - a.position.lat),
    [places]
  );

  return (
    <div className="space-y-5">
      {/* Search Bar & Category Chips */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/70 dark:bg-zinc-900/40">
        <div className="flex flex-col lg:flex-row gap-2.5">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Bangladesh campuses, public libraries, Nilkhet bookstores, exam centers..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-10 pr-24 py-2.5 text-sm outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              disabled={searching}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
            >
              {searching ? 'Finding...' : 'Search'}
            </button>

            {suggestions.length > 0 && (
              <ul className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-xl divide-y divide-zinc-100 dark:divide-zinc-900 max-h-64 overflow-y-auto">
                {suggestions.map((suggestion, idx) => (
                  <li key={`${suggestion.placePrediction?.placeId || idx}`}>
                    <button
                      type="button"
                      onClick={() => void handleSelectSuggestion(suggestion)}
                      className="w-full px-3.5 py-2.5 text-left text-xs hover:bg-violet-50 dark:hover:bg-violet-950/30 flex items-center gap-2"
                    >
                      <MapPin className="h-3.5 w-3.5 text-violet-500 shrink-0" />
                      <span className="truncate">
                        {suggestion.placePrediction?.text.text || 'Place'}
                      </span>
                    </button>
                  </li>
                ))}
                {autocompleteLoading && (
                  <li className="px-3.5 py-2 text-[11px] text-zinc-400">
                    Updating suggestions...
                  </li>
                )}
              </ul>
            )}
          </form>

          <button
            type="button"
            disabled={locating}
            onClick={handleUseMyLocation}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-xs font-semibold hover:border-violet-500 transition-colors shrink-0"
          >
            <LocateFixed className="h-4 w-4 text-violet-500" />
            <span>
              {locating ? 'Locating...' : userLocation ? 'GPS Locked' : 'Use My Location'}
            </span>
          </button>
        </div>

        {/* Category Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          {STUDY_HUB_QUERIES.map((cat) => {
            const active = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => {
                  setSearchText('');
                  resetSession();
                  void runTextSearch(cat.query, cat.label);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-violet-500/60'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {locationNotice && (
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-violet-500 shrink-0" />
            <span>{locationNotice}</span>
          </p>
        )}
      </div>

      {/* Main Map + Results Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-3">
          {/* Map Container (Explicit Height - CF2) */}
          <div className="w-full h-[440px] sm:h-[500px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 relative bg-zinc-100 dark:bg-zinc-900">
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={DHAKA_CENTER}
              defaultZoom={12}
              gestureHandling="greedy"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              {userLocation && (
                <AdvancedMarker position={userLocation} title="Your Location" zIndex={1100}>
                  <Pin background="#06b6d4" borderColor="#0e7490" glyphColor="#ffffff" />
                </AdvancedMarker>
              )}

              {sortedPlaces.map((entry, idx) => {
                const isSelected = selectedPlace?.id === entry.id;
                return (
                  <AdvancedMarkerWithRef
                    key={entry.id}
                    position={entry.position}
                    title={entry.name}
                    zIndex={isSelected ? 1000 : idx + 1}
                    onMarkerClick={(marker) => {
                      setSelectedPlace(entry);
                      setSelectedMarker(marker);
                      setInfoOpen(true);
                    }}
                  >
                    <Pin
                      background={isSelected ? '#7c3aed' : '#f59e0b'}
                      borderColor={isSelected ? '#4c1d95' : '#b45309'}
                      glyphColor="#ffffff"
                    />
                  </AdvancedMarkerWithRef>
                );
              })}

              {infoOpen && selectedPlace && selectedMarker && (
                <InfoWindow
                  anchor={selectedMarker}
                  pixelOffset={[0, -4]}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  <div className="p-1 max-w-[240px] text-zinc-900 space-y-1.5">
                    <h4 className="text-xs font-bold leading-snug">{selectedPlace.name}</h4>
                    <p className="text-[11px] text-zinc-600 leading-snug">{selectedPlace.address}</p>
                    {typeof selectedPlace.rating === 'number' && (
                      <p className="text-[11px] font-medium text-amber-700 flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                        <span>
                          {selectedPlace.rating.toFixed(1)}
                          {selectedPlace.ratingCount ? ` (${selectedPlace.ratingCount})` : ''}
                        </span>
                      </p>
                    )}
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setRouteDestination(selectedPlace)}
                        className="rounded-lg bg-violet-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-violet-500"
                      >
                        Get Route Here
                      </button>
                      {selectedPlace.websiteURI && (
                        <a
                          href={selectedPlace.websiteURI}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-medium text-violet-700 underline inline-flex items-center gap-0.5"
                        >
                          Site
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          </div>

          {/* Active Route Bar */}
          {(routeLoading || routeSummary || routeError) && (
            <div className="rounded-2xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/70 dark:bg-violet-950/30 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <RouteIcon className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" />
                  <span className="text-xs font-bold truncate">
                    {routeLoading
                      ? 'Calculating optimal route...'
                      : routeSummary
                        ? `Route to ${routeSummary.destinationName}`
                        : 'Route Status'}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  {(['DRIVING', 'TRANSIT', 'WALKING'] as TravelModeOption[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTravelMode(mode)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                        travelMode === mode
                          ? 'bg-violet-600 text-white'
                          : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {mode === 'DRIVING' ? 'Drive' : mode === 'TRANSIT' ? 'Transit' : 'Walk'}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label="Clear route"
                    onClick={clearRoute}
                    className="h-7 w-7 flex items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {routeError && <p className="text-xs text-red-600 dark:text-red-400">{routeError}</p>}

              {routeSummary && !routeLoading && (
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <span>
                    Distance:{' '}
                    <strong className="font-mono">
                      {(routeSummary.distanceMeters / 1000).toFixed(2)} km
                    </strong>
                  </span>
                  <span>
                    Estimated Time:{' '}
                    <strong className="font-mono">
                      {Math.max(1, Math.round(routeSummary.durationMillis / 60000))} min
                    </strong>
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Origin: {userLocation ? 'Your GPS Location' : 'Central Dhaka (Fallback)'}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Places Sidebar List */}
        <aside className="lg:col-span-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-zinc-950">
          <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/50">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-sm font-bold">{activeCategory}</h3>
            </div>
            <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
              {places.length} found
            </span>
          </div>

          {searchError && (
            <p className="p-4 text-xs text-red-600 dark:text-red-400 border-b border-zinc-100 dark:border-zinc-900">
              {searchError}
            </p>
          )}

          {searching && places.length === 0 ? (
            <p className="p-6 text-center text-xs text-zinc-500">
              Searching live Google Places across Bangladesh...
            </p>
          ) : places.length === 0 ? (
            <p className="p-6 text-center text-xs text-zinc-500">
              Choose a category chip or type a campus, library, or exam center above.
            </p>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-900 max-h-[500px] overflow-y-auto">
              {places.map((entry) => {
                const isSelected = selectedPlace?.id === entry.id;
                return (
                  <div
                    key={entry.id}
                    className={`p-3.5 space-y-2 transition-colors ${
                      isSelected ? 'bg-violet-50/70 dark:bg-violet-950/25' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlace(entry);
                        setInfoOpen(false);
                        if (map) {
                          map.panTo(entry.position);
                          map.setZoom(15);
                        }
                      }}
                      className="w-full text-left space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
                          {entry.name}
                        </p>
                        {typeof entry.rating === 'number' && (
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-mono text-amber-600 dark:text-amber-400 shrink-0">
                            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                            {entry.rating.toFixed(1)}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2">
                        {entry.address}
                      </p>
                    </button>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() => setRouteDestination(entry)}
                        className="inline-flex items-center gap-1 rounded-lg bg-violet-600/10 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 hover:bg-violet-600 hover:text-white px-2.5 py-1 text-[11px] font-semibold transition-colors"
                      >
                        <Navigation className="h-3 w-3" />
                        Directions
                      </button>

                      {entry.websiteURI && (
                        <a
                          href={entry.websiteURI}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-zinc-500 hover:text-violet-600"
                        >
                          Website
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}

export function CampusMapView() {
  return (
    <div className="p-4 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            Bangladesh Campus, Library &amp; Exam Center Map
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Live discovery of public universities, HSC colleges, central libraries, Nilkhet book
            markets, and transit routes.
          </p>
        </div>
      </div>

      {!GOOGLE_MAPS_API_KEY ? (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 p-6 space-y-2 text-sm">
          <p className="font-semibold text-amber-900 dark:text-amber-200">
            Google Maps API Key Required
          </p>
          <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
            Set <code className="font-mono font-semibold">VITE_GOOGLE_MAPS_API_KEY</code> in your
            environment to activate the interactive Bangladesh campus &amp; library explorer.
          </p>
        </div>
      ) : (
        <APIProvider
          apiKey={GOOGLE_MAPS_API_KEY}
          language="en"
          region="BD"
          libraries={['places', 'marker', 'routes']}
        >
          <CampusMapWorkspace />
        </APIProvider>
      )}
    </div>
  );
}
