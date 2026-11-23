import { Camera, Check, Download, Flag, FolderPlus, Heart, ImagePlus, Search, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { formatRelativeTime } from '../lib/api';
import { downloadCloudMedia, uploadCloudMedia } from '../lib/media';
import {
  createAlbum,
  createMemory,
  deleteMemory,
  subscribeToAlbums,
  subscribeToMemories,
  toggleMemoryLike,
} from '../lib/store';
import type { MemoryAlbum, MemoryItem, User } from '../types';
import { Avatar } from './Avatar';
import { CloudImg } from './CloudMedia';
import { ReportModal } from './ReportModal';

interface MemoriesViewProps {
  currentUser: User;
  onViewProfile: (userId: string) => void;
}

export function MemoriesView({ currentUser, onViewProfile }: MemoriesViewProps) {
  const [albums, setAlbums] = useState<MemoryAlbum[]>([]);
  const [allMemories, setAllMemories] = useState<MemoryItem[]>([]);
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Upload photo modal
  const [showUpload, setShowUpload] = useState(false);
  const [uploadAlbumId, setUploadAlbumId] = useState<string>('');
  const [uploadCaption, setUploadCaption] = useState('');
  const [uploadImageUrl, setUploadImageUrl] = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);
  const [savingMemory, setSavingMemory] = useState(false);

  // Admin new album modal
  const [showNewAlbum, setShowNewAlbum] = useState(false);
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumDesc, setAlbumDesc] = useState('');

  // Lightbox + Report
  const [lightboxItem, setLightboxItem] = useState<MemoryItem | null>(null);
  const [downloadingPhoto, setDownloadingPhoto] = useState(false);
  const [downloadedPhoto, setDownloadedPhoto] = useState(false);
  const [reportMemory, setReportMemory] = useState<{ id: string; preview: string } | null>(null);

  useEffect(() => {
    setLoading(true);
    const unsubAlbums = subscribeToAlbums(
      (list) => {
        setAlbums(list);
        if (list.length > 0) {
          setUploadAlbumId((prev) => prev || list[0].id);
        }
      },
      (err) => setError(err.message)
    );
    const unsubMem = subscribeToMemories(
      currentUser.id,
      (items) => {
        setAllMemories(items);
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Failed to load Rag Day memories.');
        setLoading(false);
      }
    );
    return () => {
      unsubAlbums();
      unsubMem();
    };
  }, [currentUser.id]);

  const memories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMemories.filter((m) => {
      if (selectedAlbumId && m.album_id !== selectedAlbumId) return false;
      if (!q) return true;
      return (
        m.caption.toLowerCase().includes(q) ||
        m.author_name.toLowerCase().includes(q) ||
        m.author_section.toLowerCase().includes(q) ||
        m.album_title.toLowerCase().includes(q)
      );
    });
  }, [allMemories, selectedAlbumId, searchQuery]);

  const handlePhotoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingFile(true);
    setError('');
    try {
      const res = await uploadCloudMedia(file, 'image');
      setUploadImageUrl(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleContribute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadImageUrl) return;
    const chosenAlbum = albums.find((a) => a.id === uploadAlbumId) || albums[0];
    if (!chosenAlbum) {
      setError('Create an album first before uploading.');
      return;
    }
    setSavingMemory(true);
    setError('');
    try {
      await createMemory(currentUser, {
        albumId: chosenAlbum.id,
        albumTitle: chosenAlbum.title,
        caption: uploadCaption.trim(),
        imageUrl: uploadImageUrl,
      });
      setUploadCaption('');
      setUploadImageUrl('');
      setShowUpload(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save memory.');
    } finally {
      setSavingMemory(false);
    }
  };

  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!albumTitle.trim()) return;
    try {
      await createAlbum(albumTitle.trim(), albumDesc.trim());
      setAlbumTitle('');
      setAlbumDesc('');
      setShowNewAlbum(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create album.');
    }
  };

  const handleLikeMemory = async (memoryId: string) => {
    try {
      const res = await toggleMemoryLike(memoryId, currentUser.id);
      setAllMemories((prev) =>
        prev.map((m) =>
          m.id === memoryId ? { ...m, liked_by_me: res.liked, likes_count: res.likes_count } : m
        )
      );
      if (lightboxItem?.id === memoryId) {
        setLightboxItem((prev) =>
          prev ? { ...prev, liked_by_me: res.liked, likes_count: res.likes_count } : null
        );
      }
    } catch {
      // ignore
    }
  };

  const handleDeleteMemory = async (item: MemoryItem) => {
    try {
      await deleteMemory(item.id, item.album_id);
      setLightboxItem(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete memory.');
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">Rag Day Memories</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Shared Batch 27 photo gallery organized by Rag Day event albums.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {currentUser.role === 'admin' && (
            <button
              type="button"
              onClick={() => setShowNewAlbum((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap"
            >
              <FolderPlus className="h-4 w-4 text-violet-500" />
              <span>New Album</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowUpload((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap"
          >
            <Camera className="h-4 w-4" />
            <span>Contribute Photo</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search memories by caption, student name, section, or album..."
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
        />
      </div>

      {/* Event Albums Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <button
          type="button"
          onClick={() => setSelectedAlbumId(null)}
          className={`text-left rounded-2xl border p-3.5 transition-colors ${
            selectedAlbumId === null
              ? 'border-violet-500 bg-violet-50/50 dark:bg-violet-950/25'
              : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <p className="font-display text-sm font-bold">All Memories</p>
          <p className="font-mono text-xs text-zinc-500 tabular-nums mt-1">
            {allMemories.length} photos
          </p>
        </button>

        {albums.map((album) => (
          <button
            key={album.id}
            type="button"
            onClick={() => setSelectedAlbumId(album.id)}
            className={`text-left rounded-2xl border overflow-hidden transition-colors ${
              selectedAlbumId === album.id
                ? 'border-violet-500 ring-1 ring-violet-500/30'
                : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
            }`}
          >
            {album.cover_url && (
              <div className="h-16 w-full overflow-hidden bg-zinc-900">
                <CloudImg
                  src={album.cover_url}
                  alt={album.title}
                  className="h-full w-full object-cover opacity-85"
                />
              </div>
            )}
            <div className="p-3">
              <p className="font-display text-xs font-bold truncate">{album.title}</p>
              <p className="font-mono text-[11px] text-zinc-500 tabular-nums mt-0.5">
                {allMemories.filter((m) => m.album_id === album.id).length} photos
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Admin New Album Form */}
      {showNewAlbum && currentUser.role === 'admin' && (
        <form
          onSubmit={handleCreateAlbum}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4 space-y-3"
        >
          <h3 className="font-display text-sm font-bold">Create Event Album</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={albumTitle}
              onChange={(e) => setAlbumTitle(e.target.value)}
              placeholder="Album title (e.g. Flashmob Rehearsal)"
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
            />
            <input
              type="text"
              value={albumDesc}
              onChange={(e) => setAlbumDesc(e.target.value)}
              placeholder="Short description"
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewAlbum(false)}
              className="px-3 py-1.5 text-xs text-zinc-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
            >
              Create Album
            </button>
          </div>
        </form>
      )}

      {/* Contribute Photo Form */}
      {showUpload && (
        <form
          onSubmit={handleContribute}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold">Contribute to Rag Day Gallery</h3>
            <button type="button" onClick={() => setShowUpload(false)} className="text-zinc-400 hover:text-zinc-700">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Event Album</label>
              <select
                value={uploadAlbumId}
                onChange={(e) => setUploadAlbumId(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm focus:border-violet-500 focus:outline-none"
              >
                {albums.map((a) => (
                  <option key={a.id} value={a.id}>{a.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Caption</label>
              <input
                type="text"
                value={uploadCaption}
                onChange={(e) => setUploadCaption(e.target.value)}
                placeholder="Describe this moment..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          {uploadImageUrl ? (
            <div className="relative inline-block rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
              <CloudImg src={uploadImageUrl} alt="Upload preview" className="max-h-52 object-cover" />
              <button
                type="button"
                onClick={() => setUploadImageUrl('')}
                className="absolute top-1.5 right-1.5 h-7 w-7 rounded-full bg-black/70 text-white flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-8 cursor-pointer hover:border-violet-500 transition-colors">
              <ImagePlus className="h-6 w-6 text-violet-500 mb-2" />
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {uploadingFile ? 'Saving photo...' : 'Choose a Rag Day photo (JPG, PNG, WEBP)'}
              </span>
              <input type="file" accept="image/*" onChange={handlePhotoFile} className="sr-only" />
            </label>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingMemory || uploadingFile || !uploadImageUrl}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-40"
            >
              {savingMemory ? 'Saving...' : 'Add to Gallery'}
            </button>
          </div>
        </form>
      )}

      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

      {/* Gallery Grid */}
      {loading ? (
        <p className="text-xs text-zinc-500 py-8 text-center">Loading Rag Day memories...</p>
      ) : memories.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center">
          <Camera className="h-6 w-6 text-zinc-400 mx-auto mb-2" />
          <p className="text-sm font-medium">No memory photos match this filter yet</p>
          <p className="text-xs text-zinc-500 mt-1">
            Upload the first snapshot from color splash, t-shirt signing, or farewell rehearsal.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {memories.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900 focus-visible:outline-none"
              >
                <CloudImg
                  src={item.image_url}
                  alt={item.caption || item.album_title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <span className="font-medium text-violet-600 dark:text-violet-400">{item.album_title}</span>
                    <span>·</span>
                    <span className="tabular-nums">{formatRelativeTime(item.created_at)}</span>
                  </div>
                  {item.caption && (
                    <p className="text-sm text-zinc-900 dark:text-zinc-100 mt-1 line-clamp-2">{item.caption}</p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => onViewProfile(item.user_id)}
                    className="inline-flex items-center gap-2 min-w-0 hover:underline"
                  >
                    <Avatar name={item.author_name} src={item.author_avatar} size="xs" />
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 truncate">
                      {item.author_name}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLikeMemory(item.id)}
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      item.liked_by_me ? 'text-violet-600 dark:text-violet-400' : 'text-zinc-500'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${item.liked_by_me ? 'fill-current' : ''}`} />
                    <span className="font-mono tabular-nums">{item.likes_count}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-50 overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <Avatar name={lightboxItem.author_name} src={lightboxItem.author_avatar} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate">{lightboxItem.author_name}</p>
                  <p className="text-xs text-zinc-400">
                    {lightboxItem.album_title} · {formatRelativeTime(lightboxItem.created_at)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo"
                className="h-9 w-9 flex items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-900 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-black flex items-center justify-center max-h-[65vh] overflow-hidden">
              <CloudImg
                src={lightboxItem.image_url}
                alt={lightboxItem.caption || lightboxItem.album_title}
                className="max-h-[65vh] w-auto object-contain"
              />
            </div>

            <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800">
              <p className="text-sm text-zinc-200">{lightboxItem.caption || 'HSC Batch 27 Rag Day Memory'}</p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={downloadingPhoto}
                  onClick={async () => {
                    if (!lightboxItem) return;
                    setDownloadingPhoto(true);
                    try {
                      await downloadCloudMedia(
                        lightboxItem.image_url,
                        `ragverse27-${lightboxItem.album_title}-${lightboxItem.id.slice(-6)}`
                      );
                      setDownloadedPhoto(true);
                      window.setTimeout(() => setDownloadedPhoto(false), 2200);
                    } catch (err) {
                      setError(err instanceof Error ? err.message : 'Failed to save memory photo.');
                    } finally {
                      setDownloadingPhoto(false);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                >
                  {downloadedPhoto ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      <span>{downloadingPhoto ? 'Saving...' : 'Download'}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleLikeMemory(lightboxItem.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-900"
                >
                  <Heart className={`h-4 w-4 ${lightboxItem.liked_by_me ? 'fill-violet-500 text-violet-500' : ''}`} />
                  <span className="font-mono tabular-nums">{lightboxItem.likes_count}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setReportMemory({
                      id: lightboxItem.id,
                      preview: lightboxItem.caption || lightboxItem.album_title,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-900"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>Report</span>
                </button>
                {(lightboxItem.user_id === currentUser.id || currentUser.role === 'admin') && (
                  <button
                    type="button"
                    onClick={() => handleDeleteMemory(lightboxItem)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-900/60 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-950/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {reportMemory !== null && (
        <ReportModal
          currentUser={currentUser}
          targetType="memory"
          targetId={reportMemory.id}
          targetPreview={reportMemory.preview}
          onClose={() => setReportMemory(null)}
          onSubmitted={() => setReportMemory(null)}
        />
      )}
    </div>
  );
}
