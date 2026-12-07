import {
  Activity,
  AlertTriangle,
  BadgeCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Coins,
  Crown,
  ExternalLink,
  Eye,
  EyeOff,
  Gift,
  HeartHandshake,
  Link2,
  Lock,
  Megaphone,
  MousePointerClick,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Tag,
  Trash2,
  TrendingUp,
  Video,
  Wallet,
  XCircle,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { fetchRemoteSyncedAds, isRemoteSyncedAd } from '../lib/adSync';
import { formatRelativeTime } from '../lib/api';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  activateRewardedProPass,
  createSponsorAd,
  deleteSponsorAd,
  isProPassActive,
  maskWalletNumber,
  recordSponsorClick,
  reviewProOrder,
  saveMonetizationSettings,
  savePayoutSecrets,
  submitProOrder,
  toggleSponsorAdActive,
  subscribeToPayoutSecrets,
} from '../lib/store';
import type {
  AdCategory,
  AdPlacement,
  AdSourceMode,
  MonetizationSettings,
  PayoutSecrets,
  ProOrder,
  ProPass,
  SponsorAd,
  User,
} from '../types';
import { ProAiPackView } from './ProAiPackView';
import { SponsorInterstitialModal } from './SponsorInterstitialModal';
import { SupportUsView } from './SupportUsView';

interface MonetizationViewProps {
  currentUser: User;
  appLang: AppLanguage;
  settings: MonetizationSettings;
  ads: SponsorAd[];
  myProPass: ProPass | null;
  orders: ProOrder[];
}

type MonetizeSubTab = 'pro' | 'support' | 'deals' | 'studio';

export function MonetizationView({
  currentUser,
  appLang,
  settings,
  ads,
  myProPass,
  orders,
}: MonetizationViewProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const isAdmin = currentUser.role === 'admin';
  const hasPro = isProPassActive(myProPass);

  const [subTab, setSubTab] = useState<MonetizeSubTab>('pro');
  const [bannerMsg, setBannerMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Interstitial / Video Spotlight Modal state
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightAdTarget, setSpotlightAdTarget] = useState<SponsorAd | null>(null);
  const [spotlightMode, setSpotlightMode] = useState<'reward_pass' | 'ai_pack' | 'preview'>('reward_pass');
  const [aiPackUnlocked, setAiPackUnlocked] = useState(false);

  // Pro Checkout state
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'season'>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<ProOrder['payment_method']>('bKash');
  const [senderNumber, setSenderNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  const [submittingOrder, setSubmittingOrder] = useState(false);

  // Deals filter state
  const [dealCategory, setDealCategory] = useState<'All' | AdCategory>('All');
  const [dealSearch, setDealSearch] = useState('');

  // Admin Studio: public settings state
  const [cfgAdsEnabled, setCfgAdsEnabled] = useState(settings.ads_enabled);
  const [cfgAdsenseClient, setCfgAdsenseClient] = useState(settings.adsense_client_id);
  const [cfgSlotFeed, setCfgSlotFeed] = useState(settings.adsense_slot_feed);
  const [cfgSlotRail, setCfgSlotRail] = useState(settings.adsense_slot_rail);
  const [cfgSlotInterstitial, setCfgSlotInterstitial] = useState(settings.adsense_slot_interstitial);
  const [cfgInterstitialEnabled, setCfgInterstitialEnabled] = useState(settings.interstitial_enabled);
  const [cfgAutoSyncEnabled, setCfgAutoSyncEnabled] = useState(settings.auto_sync_enabled);
  const [cfgAdsenseAutoAds, setCfgAdsenseAutoAds] = useState(settings.adsense_auto_ads);
  const [cfgRotationSeconds, setCfgRotationSeconds] = useState(String(settings.ad_rotation_seconds));
  const [cfgSourceMode, setCfgSourceMode] = useState<AdSourceMode>(settings.ad_source_mode);
  const [cfgAutoHideUnfilled, setCfgAutoHideUnfilled] = useState(settings.auto_hide_unfilled);
  const [cfgAdFeedUrl, setCfgAdFeedUrl] = useState(settings.ad_feed_url);
  const [testingFeed, setTestingFeed] = useState(false);
  const [feedTestResult, setFeedTestResult] = useState<string>('');
  const [cfgHostedBkash, setCfgHostedBkash] = useState(settings.hosted_bkash_url);
  const [cfgHostedNagad, setCfgHostedNagad] = useState(settings.hosted_nagad_url);
  const [cfgMonthlyBdt, setCfgMonthlyBdt] = useState(String(settings.pro_monthly_bdt));
  const [cfgSeasonBdt, setCfgSeasonBdt] = useState(String(settings.pro_season_bdt));
  const [cfgRewardHours, setCfgRewardHours] = useState(String(settings.rewarded_pass_hours));
  const [savingSettings, setSavingSettings] = useState(false);

  // Admin Studio: hidden wallet numbers (never stored in public monetization_settings)
  const [payoutSecrets, setPayoutSecrets] = useState<PayoutSecrets | null>(null);
  const [secretBkash, setSecretBkash] = useState('');
  const [secretNagad, setSecretNagad] = useState('');
  const [secretRocket, setSecretRocket] = useState('');
  const [showRawSecrets, setShowRawSecrets] = useState(false);
  const [savingSecrets, setSavingSecrets] = useState(false);

  // Admin Studio: new sponsor / video spotlight campaign state
  const [adSponsor, setAdSponsor] = useState('');
  const [adTitle, setAdTitle] = useState('');
  const [adDesc, setAdDesc] = useState('');
  const [adCtaLabel, setAdCtaLabel] = useState('');
  const [adCtaUrl, setAdCtaUrl] = useState('');
  const [adVideoUrl, setAdVideoUrl] = useState('');
  const [adPlacement, setAdPlacement] = useState<AdPlacement>('feed');
  const [adCategory, setAdCategory] = useState<AdCategory>('Sponsor');
  const [adPriceBadge, setAdPriceBadge] = useState('');
  const [adCpmBdt, setAdCpmBdt] = useState('120');
  const [creatingAd, setCreatingAd] = useState(false);
  const [seedingStarterAds, setSeedingStarterAds] = useState(false);
  const [reviewingOrderId, setReviewingOrderId] = useState<string | null>(null);
  const [copiedAdsTxt, setCopiedAdsTxt] = useState(false);

  useEffect(() => {
    setCfgAdsEnabled(settings.ads_enabled);
    setCfgAdsenseClient(settings.adsense_client_id);
    setCfgSlotFeed(settings.adsense_slot_feed);
    setCfgSlotRail(settings.adsense_slot_rail);
    setCfgSlotInterstitial(settings.adsense_slot_interstitial);
    setCfgInterstitialEnabled(settings.interstitial_enabled);
    setCfgAutoSyncEnabled(settings.auto_sync_enabled);
    setCfgAdsenseAutoAds(settings.adsense_auto_ads);
    setCfgRotationSeconds(String(settings.ad_rotation_seconds));
    setCfgSourceMode(settings.ad_source_mode);
    setCfgAutoHideUnfilled(settings.auto_hide_unfilled);
    setCfgAdFeedUrl(settings.ad_feed_url);
    setCfgHostedBkash(settings.hosted_bkash_url);
    setCfgHostedNagad(settings.hosted_nagad_url);
    setCfgMonthlyBdt(String(settings.pro_monthly_bdt));
    setCfgSeasonBdt(String(settings.pro_season_bdt));
    setCfgRewardHours(String(settings.rewarded_pass_hours));
  }, [settings]);

  useEffect(() => {
    if (!isAdmin) return;
    const unsub = subscribeToPayoutSecrets((sec) => {
      setPayoutSecrets(sec);
      setSecretBkash(sec.bkash_number || '');
      setSecretNagad(sec.nagad_number || '');
      setSecretRocket(sec.rocket_number || '');
    });
    return () => unsub();
  }, [isAdmin]);

  const activeAds = useMemo(() => ads.filter((a) => a.active), [ads]);

  const filteredDeals = useMemo(() => {
    const q = dealSearch.trim().toLowerCase();
    return activeAds.filter((a) => {
      if (dealCategory !== 'All' && a.category !== dealCategory) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.sponsor_name.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
      );
    });
  }, [activeAds, dealCategory, dealSearch]);

  const myOrders = useMemo(
    () => orders.filter((o) => o.user_id === currentUser.id),
    [orders, currentUser.id]
  );

  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === 'pending'),
    [orders]
  );

  const analytics = useMemo(() => {
    const approvedOrdersRevenue = orders
      .filter((o) => o.status === 'approved')
      .reduce((acc, o) => acc + o.amount_bdt, 0);
    const totalImpressions = ads.reduce((acc, a) => acc + a.impressions, 0);
    const totalClicks = ads.reduce((acc, a) => acc + a.clicks, 0);
    const estAdRevenue = ads.reduce(
      (acc, a) => acc + (a.impressions / 1000) * (a.estimated_cpm_bdt || 0),
      0
    );
    const ctr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
    return {
      approvedOrdersRevenue,
      totalImpressions,
      totalClicks,
      estAdRevenue,
      ctr,
    };
  }, [orders, ads]);

  const adsenseDiagnostics = useMemo(() => {
    const pubId = cfgAdsenseClient.trim();
    const hasValidPub = /^ca-pub-\d{10,20}$/.test(pubId);
    const hasFeedSlot = /^\d{6,20}$/.test(cfgSlotFeed.trim());
    const hasRailSlot = /^\d{6,20}$/.test(cfgSlotRail.trim());
    const hasInterstitialSlot = /^\d{6,20}$/.test(cfgSlotInterstitial.trim());
    const host = typeof window !== 'undefined' ? window.location.hostname : '';
    const isPreviewOrLocal =
      !host ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host.endsWith('.run.app') ||
      host.endsWith('.web.app');
    const adsTxtLine = hasValidPub
      ? `google.com, pub-${pubId.replace(/^ca-pub-/, '')}, DIRECT, f08c47fec0942fa0`
      : '';
    return {
      hasValidPub,
      hasFeedSlot,
      hasRailSlot,
      hasInterstitialSlot,
      host,
      isPreviewOrLocal,
      adsTxtLine,
    };
  }, [cfgAdsenseClient, cfgSlotFeed, cfgSlotRail, cfgSlotInterstitial]);

  const openSpotlightModal = (
    mode: 'reward_pass' | 'ai_pack' | 'preview',
    preferredAd: SponsorAd | null = null
  ) => {
    setBannerMsg(null);
    setSpotlightMode(mode);
    setSpotlightAdTarget(preferredAd);
    setSpotlightOpen(true);
  };

  const handleSpotlightReward = async () => {
    if (spotlightMode === 'preview') {
      setSpotlightOpen(false);
      return;
    }
    try {
      await activateRewardedProPass(currentUser.id, settings.rewarded_pass_hours);
      setAiPackUnlocked(true);
      setSpotlightOpen(false);
      setBannerMsg({
        type: 'ok',
        text:
          spotlightMode === 'ai_pack'
            ? t(
                `Sponsor break complete! Pro AI Mock & PDF Packs + ${settings.rewarded_pass_hours}h Ad-Free Pass unlocked.`,
                `স্পন্সর ব্রেক সম্পন্ন হয়েছে! প্রো AI মক ও PDF প্যাক এবং ${settings.rewarded_pass_hours} ঘণ্টার প্রো পাস চালু হয়েছে।`
              )
            : t(
                `Ad-Free Pass activated for ${settings.rewarded_pass_hours} hours!`,
                `${settings.rewarded_pass_hours} ঘণ্টার জন্য বিজ্ঞাপন-মুক্ত প্রো পাস চালু হয়েছে!`
              ),
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : t('Could not activate pass.', 'পাস চালু করা যায়নি।'),
      });
    }
  };

  const handleSubmitOrder = async (e: FormEvent) => {
    e.preventDefault();
    setSubmittingOrder(true);
    setBannerMsg(null);
    try {
      const amount =
        selectedPlan === 'season' ? settings.pro_season_bdt : settings.pro_monthly_bdt;
      await submitProOrder(currentUser, {
        plan_id: selectedPlan,
        amount_bdt: amount,
        payment_method: paymentMethod,
        sender_number: senderNumber,
        trx_id: trxId,
      });
      setSenderNumber('');
      setTrxId('');
      setBannerMsg({
        type: 'ok',
        text: t(
          'Payment TrxID submitted! Admin verification will unlock your HSC Pro badge shortly.',
          'পেমেন্ট TrxID জমা হয়েছে! অ্যাডমিন যাচাই করলেই আপনার HSC প্রো ব্যাজ চালু হবে।'
        ),
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : t('Submission failed.', 'জমা দেওয়া যায়নি।'),
      });
    } finally {
      setSubmittingOrder(false);
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setBannerMsg(null);
    try {
      await saveMonetizationSettings(currentUser, {
        ads_enabled: cfgAdsEnabled,
        adsense_client_id: cfgAdsenseClient,
        adsense_slot_feed: cfgSlotFeed,
        adsense_slot_rail: cfgSlotRail,
        adsense_slot_interstitial: cfgSlotInterstitial,
        interstitial_enabled: cfgInterstitialEnabled,
        auto_sync_enabled: cfgAutoSyncEnabled,
        adsense_auto_ads: cfgAdsenseAutoAds,
        ad_rotation_seconds: Math.max(15, Math.min(300, Number(cfgRotationSeconds) || 45)),
        ad_source_mode: cfgSourceMode,
        auto_hide_unfilled: cfgAutoHideUnfilled,
        ad_feed_url: cfgAdFeedUrl.trim(),
        bkash_enabled: settings.bkash_enabled,
        nagad_enabled: settings.nagad_enabled,
        rocket_enabled: settings.rocket_enabled,
        bkash_masked: settings.bkash_masked,
        nagad_masked: settings.nagad_masked,
        rocket_masked: settings.rocket_masked,
        hosted_bkash_url: cfgHostedBkash,
        hosted_nagad_url: cfgHostedNagad,
        pro_monthly_bdt: Number(cfgMonthlyBdt) || 99,
        pro_season_bdt: Number(cfgSeasonBdt) || 499,
        rewarded_pass_hours: Number(cfgRewardHours) || 24,
      });
      setBannerMsg({
        type: 'ok',
        text: t(
          'Auto-Sync Ad Engine, AdSense, hosted payment links & pricing saved live!',
          'অটো-সিঙ্ক বিজ্ঞাপন, AdSense, হোস্টেড লিংক ও মূল্য সেটিংস লাইভ সংরক্ষিত হয়েছে!'
        ),
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : t('Failed to save settings.', 'সেটিংস সেভ হয়নি।'),
      });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleTestRemoteFeed = async () => {
    const cleanUrl = cfgAdFeedUrl.trim();
    if (!cleanUrl) {
      setFeedTestResult(
        t('Enter an https:// JSON ad feed URL first.', 'আগে একটি https:// JSON অ্যাড ফিড লিংক দিন।')
      );
      return;
    }
    setTestingFeed(true);
    setFeedTestResult('');
    try {
      const res = await fetchRemoteSyncedAds({ testUrl: cleanUrl, refresh: true });
      setFeedTestResult(
        t(
          `Synced ${res.ads.length} valid ad(s) from ${res.sourceHost}. Click Save to activate for all users.`,
          `${res.sourceHost} থেকে ${res.ads.length}টি বিজ্ঞাপন পাওয়া গেছে। সবার জন্য চালু করতে সেভ করুন।`
        )
      );
    } catch (err) {
      setFeedTestResult(
        err instanceof Error ? err.message : t('Remote feed test failed.', 'রিমোট ফিড পরীক্ষা ব্যর্থ হয়েছে।')
      );
    } finally {
      setTestingFeed(false);
    }
  };

  const handleSavePayoutVault = async (e: FormEvent) => {
    e.preventDefault();
    setSavingSecrets(true);
    setBannerMsg(null);
    try {
      await savePayoutSecrets(currentUser, settings, {
        bkash_number: secretBkash.trim(),
        nagad_number: secretNagad.trim(),
        rocket_number: secretRocket.trim(),
      });
      setBannerMsg({
        type: 'ok',
        text: t(
          'Hidden wallet vault updated! Raw numbers stay hidden from students.',
          'গোপন ওয়ালেট ভল্ট আপডেট হয়েছে! সাধারণ শিক্ষার্থীরা আসল নম্বর দেখতে পাবে না।'
        ),
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : t('Could not update vault.', 'ভল্ট আপডেট করা যায়নি।'),
      });
    } finally {
      setSavingSecrets(false);
    }
  };

  const handleCreateAd = async (e: FormEvent) => {
    e.preventDefault();
    setCreatingAd(true);
    setBannerMsg(null);
    try {
      await createSponsorAd(currentUser, {
        sponsor_name: adSponsor,
        title: adTitle,
        description: adDesc,
        cta_label: adCtaLabel || t('View Offer', 'অফার দেখুন'),
        cta_url: adCtaUrl,
        video_url: adVideoUrl.trim(),
        placement: adPlacement,
        category: adCategory,
        price_badge: adPriceBadge,
        estimated_cpm_bdt: Number(adCpmBdt) || 0,
      });
      setAdSponsor('');
      setAdTitle('');
      setAdDesc('');
      setAdCtaLabel('');
      setAdCtaUrl('');
      setAdVideoUrl('');
      setAdPriceBadge('');
      setBannerMsg({
        type: 'ok',
        text: t('Sponsor / Video campaign published live!', 'স্পন্সর / ভিডিও ক্যাম্পেইন প্রকাশিত হয়েছে!'),
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : t('Could not create campaign.', 'ক্যাম্পেইন তৈরি হয়নি।'),
      });
    } finally {
      setCreatingAd(false);
    }
  };

  const handleSeedStarterAds = async () => {
    setSeedingStarterAds(true);
    setBannerMsg(null);
    try {
      const existingTitles = new Set(ads.map((a) => a.title.trim().toLowerCase()));
      const starterPacks: Array<{
        sponsor_name: string;
        title: string;
        description: string;
        cta_label: string;
        cta_url: string;
        video_url: string;
        placement: AdPlacement;
        category: AdCategory;
        price_badge: string;
        estimated_cpm_bdt: number;
      }> = [
        {
          sponsor_name: 'Rokomari HSC Store',
          title: 'HSC 2027 Test Paper & Guide Collection',
          description:
            'Official Board Question Banks, Royal & Panjeree Guides, and Formula Pocket Books delivered across Bangladesh.',
          cta_label: 'Browse Books',
          cta_url: 'https://www.rokomari.com/book/category/2111/hsc-books',
          video_url: '',
          placement: 'feed',
          category: 'Affiliate',
          price_badge: 'UP TO 28% OFF',
          estimated_cpm_bdt: 140,
        },
        {
          sponsor_name: 'HSC Science Lab Partner',
          title: 'HSC Physics & Chemistry Practical Formula Pack',
          description:
            'High-yield MCQ cheat sheets, vector/calculus notes, and board practical exam walkthroughs for 2027 candidates.',
          cta_label: 'Explore Pack',
          cta_url: 'https://hsc-os.ai.studio/subjects/hsc-physics-1st-2nd-paper',
          video_url: '',
          placement: 'rail',
          category: 'Course',
          price_badge: 'HSC 2027',
          estimated_cpm_bdt: 110,
        },
        {
          sponsor_name: 'HSC Study Essentials',
          title: 'Casio Scientific Calculator & Exam Kit',
          description:
            'Board-approved fx-991EX/CW scientific calculators & geometry box bundles curated for HSC Science exams.',
          cta_label: 'View Exam Kit',
          cta_url: 'https://www.rokomari.com/electronics/category/2144/scientific-calculator',
          video_url: '',
          placement: 'formulas',
          category: 'Sponsor',
          price_badge: 'POPULAR',
          estimated_cpm_bdt: 95,
        },
      ];

      let createdCount = 0;
      for (const pack of starterPacks) {
        if (existingTitles.has(pack.title.toLowerCase())) continue;
        await createSponsorAd(currentUser, pack);
        createdCount += 1;
      }

      setBannerMsg({
        type: 'ok',
        text:
          createdCount > 0
            ? t(
                `Published ${createdCount} HSC Sponsor/Affiliate ad card(s) across Feed, Right Rail & Formula Vault!`,
                `ফিড, ডান সাইডবার এবং সূত্র ভাণ্ডারে ${createdCount}টি স্পন্সর/অ্যাফিলিয়েট কার্ড চালু করা হয়েছে!`
              )
            : t(
                'Starter HSC Sponsor/Affiliate pack is already active.',
                'স্টার্টার HSC স্পন্সর/অ্যাফিলিয়েট কার্ডগুলো ইতোমধ্যেই চালু আছে।'
              ),
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : t('Could not load starter ads.', 'স্টার্টার বিজ্ঞাপন চালু করা যায়নি।'),
      });
    } finally {
      setSeedingStarterAds(false);
    }
  };

  const handleReviewOrder = async (order: ProOrder, decision: 'approved' | 'rejected') => {
    setReviewingOrderId(order.id);
    setBannerMsg(null);
    try {
      await reviewProOrder(
        currentUser,
        order,
        decision,
        decision === 'approved' ? 'Verified & Pro activated' : 'TrxID mismatch / unverified'
      );
      setBannerMsg({
        type: 'ok',
        text:
          decision === 'approved'
            ? t(`Approved Pro for ${order.user_name}`, `${order.user_name}-এর প্রো অনুমোদিত হয়েছে`)
            : t(`Rejected order from ${order.user_name}`, `${order.user_name}-এর অর্ডার বাতিল করা হয়েছে`),
      });
    } catch (err) {
      setBannerMsg({
        type: 'err',
        text: err instanceof Error ? err.message : t('Review failed.', 'রিভিউ করা যায়নি।'),
      });
    } finally {
      setReviewingOrderId(null);
    }
  };

  const passExpiryText = useMemo(() => {
    if (!myProPass?.expires_at) return '';
    const d = new Date(myProPass.expires_at);
    if (Number.isNaN(d.getTime())) return '';
    return d.toLocaleString(appLang === 'bn' ? 'bn-BD' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  }, [myProPass?.expires_at, appLang]);

  const hostedCheckoutLinks = [
    { name: 'bKash Payment Link', url: settings.hosted_bkash_url },
    { name: 'Nagad Payment Link', url: settings.hosted_nagad_url },
  ].filter((item) => item.url.startsWith('https://'));

  const maskedPayoutList = [
    settings.bkash_enabled && settings.bkash_masked
      ? { name: 'bKash', masked: settings.bkash_masked, color: 'text-pink-600 dark:text-pink-400' }
      : null,
    settings.nagad_enabled && settings.nagad_masked
      ? { name: 'Nagad', masked: settings.nagad_masked, color: 'text-orange-600 dark:text-orange-400' }
      : null,
    settings.rocket_enabled && settings.rocket_masked
      ? { name: 'Rocket', masked: settings.rocket_masked, color: 'text-purple-600 dark:text-purple-400' }
      : null,
  ].filter((x): x is { name: string; masked: string; color: string } => Boolean(x));

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Top Hero Membership Status */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-violet-600/10 via-white to-amber-500/10 dark:from-violet-950/50 dark:via-zinc-950 dark:to-amber-950/20 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-violet-100 dark:bg-violet-950/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
              <Crown className="h-3.5 w-3.5 text-amber-500" />
              {t('HSC Pro, Support Us & Revenue Hub', 'HSC প্রো, সাপোর্ট ও আয় কেন্দ্র')}
            </div>
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              {hasPro
                ? t('HSC Pro Ad-Free Access Active', 'HSC প্রো বিজ্ঞাপন-মুক্ত অ্যাক্সেস চালু আছে')
                : t('Upgrade to HSC Pro, Support Us or Watch Spotlight', 'HSC প্রো নিন, সাপোর্ট করুন অথবা স্পটলাইট দেখুন')}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-2xl">
              {hasPro
                ? t(
                    `Your account is Ad-Free (${
                      myProPass?.plan_tier === 'pro_season'
                        ? 'HSC Season Pro'
                        : myProPass?.plan_tier === 'pro_monthly'
                          ? 'Monthly Pro'
                          : '24h Reward Pass'
                    }) until ${passExpiryText}.`,
                    `আপনার অ্যাকাউন্ট এখন বিজ্ঞাপন-মুক্ত (${passExpiryText} পর্যন্ত সক্রিয়)।`
                  )
                : t(
                    'Unlock AI Mock & PDF Study Packs, remove ads via 10s Sponsor Spotlight, or support the developer securely with masked bKash/Nagad checkout.',
                    'AI মক টেস্ট ও প্রিন্টেবল PDF প্যাক আনলক করুন, ১০ সেকেন্ড স্পন্সর স্পটলাইটে বিজ্ঞাপন বন্ধ করুন অথবা নিরাপদ বিকাশ/নগদ সাপোর্ট পাঠান।'
                  )}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold flex items-center gap-2 ${
                hasPro
                  ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {hasPro ? (
                <>
                  <BadgeCheck className="h-4 w-4 text-emerald-500" />
                  <span>{t('Ad-Free Active', 'বিজ্ঞাপন-মুক্ত চালু')}</span>
                </>
              ) : (
                <>
                  <Coins className="h-4 w-4 text-amber-500" />
                  <span>{t('Free Ad-Supported', 'ফ্রি (বিজ্ঞাপনসহ)')}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Sub-Navigation */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setSubTab('pro')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              subTab === 'pro'
                ? 'bg-violet-600 text-white'
                : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
            }`}
          >
            <Crown className="h-3.5 w-3.5" />
            {t('HSC Pro & AI Pack', 'HSC প্রো ও AI প্যাক')}
          </button>

          <button
            type="button"
            onClick={() => setSubTab('support')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              subTab === 'support'
                ? 'bg-pink-600 text-white'
                : 'border border-pink-200 dark:border-pink-800/60 bg-pink-50/70 dark:bg-pink-950/30 text-pink-700 dark:text-pink-300 hover:bg-pink-100/70 dark:hover:bg-pink-950/50'
            }`}
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            {t('Support Us (bKash / Nagad)', 'সাপোর্ট করুন (বিকাশ / নগদ)')}
          </button>

          <button
            type="button"
            onClick={() => setSubTab('deals')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              subTab === 'deals'
                ? 'bg-violet-600 text-white'
                : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t('Sponsors & Video Deals', 'স্পন্সর ও ভিডিও অফার')}
            <span className="font-mono text-[10px] opacity-80">({activeAds.length})</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setSubTab('studio')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                subTab === 'studio'
                  ? 'bg-amber-600 text-white'
                  : 'border border-amber-300 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/60'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {t('Owner Earn Studio', 'অ্যাডমিন আয় স্টুডিও')}
              {pendingOrders.length > 0 && (
                <span className="rounded-md bg-rose-600 px-1.5 py-0.5 text-[10px] font-mono text-white">
                  {pendingOrders.length}
                </span>
              )}
            </button>
          )}
        </div>
      </div>

      {bannerMsg && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-medium flex items-center justify-between gap-2 ${
            bannerMsg.type === 'ok'
              ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
              : 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
          }`}
        >
          <span>{bannerMsg.text}</span>
          <button
            type="button"
            onClick={() => setBannerMsg(null)}
            className="text-[11px] opacity-70 hover:opacity-100"
          >
            {t('Dismiss', 'বন্ধ করুন')}
          </button>
        </div>
      )}

      {/* TAB 1: HSC PRO, REWARDED SPOTLIGHT & PRO AI PACKS */}
      {subTab === 'pro' && (
        <div className="space-y-6">
          {/* Rewarded 10s Sponsor / Video Spotlight Modal Launcher */}
          <div className="rounded-2xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/60 dark:bg-amber-950/20 p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <Gift className="h-4 w-4 text-amber-500" />
                {t(
                  `Unlock ${settings.rewarded_pass_hours}h Free Ad-Free Pass + AI Mock Pack`,
                  `ফ্রি ${settings.rewarded_pass_hours} ঘণ্টার প্রো পাস ও AI মক প্যাক আনলক করুন`
                )}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                {t(
                  'Open a 10-second Web Interstitial / Sponsor Video Spotlight to unlock Pro features for free.',
                  '১০ সেকেন্ডের একটি স্পন্সর ভিডিও স্পটলাইট দেখেই সম্পূর্ণ ফ্রিতে প্রো সুবিধা আনলক করুন।'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openSpotlightModal('reward_pass')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t('Watch 10s Sponsor Spotlight', '১০ সেকেন্ড স্পটলাইট দেখুন')}
            </button>
          </div>

          {/* Plan Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setSelectedPlan('monthly')}
              className={`text-left rounded-2xl border p-5 space-y-3 transition-all ${
                selectedPlan === 'monthly'
                  ? 'border-violet-600 bg-violet-50/70 dark:bg-violet-950/30 ring-2 ring-violet-600/20'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  {t('Monthly Pro · 30 Days', 'মাসিক প্রো · ৩০ দিন')}
                </span>
                {selectedPlan === 'monthly' && (
                  <CheckCircle2 className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                  ৳{settings.pro_monthly_bdt}
                </span>
                <span className="text-xs text-zinc-500">/ {t('month', 'মাস')}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {t('100% Ad-Free Feed, Formula Vault & Break Arena', 'সম্পূর্ণ বিজ্ঞাপন-মুক্ত ফিড, সূত্র ভাণ্ডার ও গেম এরিনা')}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {t('Unlimited Pro AI Mock Tests & Printable PDF Study Packs', 'আনলিমিটেড AI মক টেস্ট ও প্রিন্টেবল PDF প্যাক')}
                </li>
              </ul>
            </button>

            <button
              type="button"
              onClick={() => setSelectedPlan('season')}
              className={`text-left rounded-2xl border p-5 space-y-3 transition-all ${
                selectedPlan === 'season'
                  ? 'border-violet-600 bg-violet-50/70 dark:bg-violet-950/30 ring-2 ring-violet-600/20'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  {t('HSC Board Season · 6 Months', 'HSC বোর্ড সিজন · ৬ মাস')}
                </span>
                {selectedPlan === 'season' && (
                  <CheckCircle2 className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                )}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50">
                  ৳{settings.pro_season_bdt}
                </span>
                <span className="text-xs text-zinc-500">/ {t('180 days', '১৮০ দিন')}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {t('Best value — full HSC exam season Ad-Free & AI Packs', 'সেরা সাশ্রয় — পুরো HSC পরীক্ষার সিজন প্রো অ্যাক্সেস')}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  {t('Directly funds AI & Cloud server uptime', 'AI ও ক্লাউড সার্ভার সচল রাখতে সরাসরি সহায়তা')}
                </li>
              </ul>
            </button>
          </div>

          {/* Mobile Banking Checkout (Privacy-Protected Masked Wallet + Hosted Links) */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <Wallet className="h-4 w-4 text-violet-500" />
                {t('Complete Upgrade via bKash / Nagad', 'বিকাশ / নগদ দিয়ে প্রো আপগ্রেড সম্পন্ন করুন')}
              </h3>
              <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                ৳{selectedPlan === 'season' ? settings.pro_season_bdt : settings.pro_monthly_bdt}
              </span>
            </div>

            {hostedCheckoutLinks.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {hostedCheckoutLinks.map((lnk) => (
                  <a
                    key={lnk.name}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 hover:bg-pink-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    <span>{lnk.name}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}

            {maskedPayoutList.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {maskedPayoutList.map((pm) => (
                  <div
                    key={pm.name}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className={`text-[11px] font-bold ${pm.color}`}>{pm.name} Protected Wallet</p>
                      <p className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                        {pm.masked}
                      </p>
                    </div>
                    <Lock className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-xl border border-pink-200/80 dark:border-pink-800/40 bg-pink-50/50 dark:bg-pink-950/20 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-zinc-700 dark:text-zinc-300">
                {t(
                  'Want to send a direct support gift or use Hosted Payment Request first? Open the Support Us tab.',
                  'হোস্টেড লিংক বা সাপোর্ট রিকোয়েস্ট পাঠাতে চাইলে সাপোর্ট করুন ট্যাব ব্যবহার করুন।'
                )}
              </span>
              <button
                type="button"
                onClick={() => setSubTab('support')}
                className="font-semibold text-pink-600 dark:text-pink-400 hover:underline"
              >
                {t('Open Support Us ->', 'সাপোর্ট ট্যাব খুলুন ->')}
              </button>
            </div>

            <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  {t('Payment Method', 'পেমেন্ট মাধ্যম')}
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as ProOrder['payment_method'])}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
                >
                  <option value="bKash">bKash</option>
                  <option value="Nagad">Nagad</option>
                  <option value="Rocket">Rocket</option>
                  <option value="Bank/Card">Bank / Card</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  {t('Sender Number (Last digits ok)', 'প্রেরকের নম্বর')}
                </label>
                <input
                  type="text"
                  required
                  value={senderNumber}
                  onChange={(e) => setSenderNumber(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  {t('Transaction ID (TrxID)', 'ট্রানজেকশন আইডি (TrxID)')}
                </label>
                <input
                  type="text"
                  required
                  value={trxId}
                  onChange={(e) => setTrxId(e.target.value)}
                  placeholder="e.g. BL74K92X1Q"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono uppercase"
                />
              </div>
              <div className="sm:col-span-3 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={submittingOrder}
                  className="rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  {submittingOrder
                    ? t('Submitting...', 'জমা হচ্ছে...')
                    : t('Submit TrxID for Verification', 'যাচাইয়ের জন্য TrxID জমা দিন')}
                </button>
              </div>
            </form>

            {myOrders.length > 0 && (
              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                <p className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  {t('My Upgrade Submissions', 'আমার পেমেন্ট ইতিহাস')}
                </p>
                <div className="space-y-2">
                  {myOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {ord.plan_id === 'season' ? 'HSC Season Pro' : 'Monthly Pro'} · ৳
                          {ord.amount_bdt} ({ord.payment_method})
                        </p>
                        <p className="text-[11px] font-mono text-zinc-500">
                          TrxID: {ord.trx_id} · {ord.sender_number} · {formatRelativeTime(ord.created_at)}
                        </p>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                          ord.status === 'approved'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : ord.status === 'rejected'
                              ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                              : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        }`}
                      >
                        {ord.status === 'approved'
                          ? t('Approved', 'অনুমোদিত')
                          : ord.status === 'rejected'
                            ? t('Rejected', 'বাতিল')
                            : t('Pending Review', 'যাচাই চলছে')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Pro AI Mock Test & Printable PDF Study Packs */}
          <ProAiPackView
            currentUser={currentUser}
            appLang={appLang}
            hasPro={hasPro}
            spotlightUnlocked={aiPackUnlocked}
            onRequestSpotlightUnlock={() => openSpotlightModal('ai_pack')}
          />
        </div>
      )}

      {/* TAB 2: SUPPORT US (HOSTED bKash/Nagad + MASKED NUMBER + SUPPORTERS WALL) */}
      {subTab === 'support' && (
        <SupportUsView currentUser={currentUser} appLang={appLang} settings={settings} />
      )}

      {/* TAB 3: SPONSORS, AFFILIATES & VIDEO SPOTLIGHTS */}
      {subTab === 'deals' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {(['All', 'Video Spotlight', 'Sponsor', 'Affiliate', 'Course'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDealCategory(cat)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    dealCategory === cat
                      ? 'bg-violet-600 text-white'
                      : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                  }`}
                >
                  {cat === 'All'
                    ? t('All Offers', 'সব অফার')
                    : cat === 'Video Spotlight'
                      ? t('Video Spotlights', 'ভিডিও স্পটলাইট')
                      : cat === 'Affiliate'
                        ? t('Affiliate Books', 'অ্যাফিলিয়েট বই')
                        : cat === 'Course'
                          ? t('HSC Courses', 'HSC কোর্স')
                          : t('Sponsors', 'স্পন্সর')}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={dealSearch}
                onChange={(e) => setDealSearch(e.target.value)}
                placeholder={t('Search books, coaching, offers...', 'বই, কোর্স বা অফার খুঁজুন...')}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-8 pr-3 py-1.5 text-xs"
              />
            </div>
          </div>

          {filteredDeals.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 p-10 text-center space-y-2">
              <Megaphone className="h-8 w-8 text-zinc-400 mx-auto" />
              <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                {t('No partner deals published yet', 'এখনো কোনো পার্টনার অফার যোগ করা হয়নি')}
              </p>
              <p className="text-xs text-zinc-500 max-w-md mx-auto">
                {isAdmin
                  ? t(
                      'Open the Owner Earn Studio tab to add Rokomari affiliate books, coaching courses, or Video Spotlights.',
                      'রকমারি অ্যাফিলিয়েট বই, কোর্স বা ভিডিও স্পটলাইট যোগ করতে অ্যাডমিন আয় স্টুডিও ট্যাব খুলুন।'
                    )
                  : t(
                      'Verified HSC books, test paper discounts, and sponsor video offers added by the admin will appear here.',
                      'অ্যাডমিন কর্তৃক যুক্ত যাচাইকৃত HSC বই, টেস্ট পেপার ও স্পন্সর অফার এখানে দেখা যাবে।'
                    )}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDeals.map((ad) => (
                <div
                  key={ad.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-violet-100 dark:bg-violet-950/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                        {ad.category} · {ad.sponsor_name}
                      </span>
                      {ad.price_badge && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                          <Tag className="h-3 w-3" />
                          {ad.price_badge}
                        </span>
                      )}
                    </div>
                    <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                      {ad.title}
                    </h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {ad.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900 flex-wrap">
                    <span className="text-[11px] text-zinc-400">
                      {t('Placement', 'প্লেসমেন্ট')}: {ad.placement}
                    </span>
                    <div className="flex items-center gap-2">
                      {(ad.video_url || ad.category === 'Video Spotlight' || ad.placement === 'interstitial') && (
                        <button
                          type="button"
                          onClick={() => openSpotlightModal('reward_pass', ad)}
                          className="inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-700 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                        >
                          <Video className="h-3.5 w-3.5" />
                          {t('Watch Spotlight', 'স্পটলাইট দেখুন')}
                        </button>
                      )}
                      {!isRemoteSyncedAd(ad) && (
                        <a
                          href={ad.cta_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => void recordSponsorClick(ad.id)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                        >
                          <span>{ad.cta_label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {isRemoteSyncedAd(ad) && (
                        <a
                          href={ad.cta_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                        >
                          <span>{ad.cta_label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: OWNER EARN STUDIO (ADMIN ONLY) */}
      {subTab === 'studio' && isAdmin && (
        <div className="space-y-6">
          {/* Real Firestore Revenue & Traffic Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
              <p className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1">
                <Coins className="h-3.5 w-3.5 text-emerald-500" />
                {t('Verified Pro Revenue', 'প্রো সদস্য আয়')}
              </p>
              <p className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                ৳{analytics.approvedOrdersRevenue}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
              <p className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5 text-amber-500" />
                {t('Est. Sponsor CPM Value', 'আনুমানিক স্পন্সর আয়')}
              </p>
              <p className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                ৳{analytics.estAdRevenue.toFixed(2)}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
              <p className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1">
                <Eye className="h-3.5 w-3.5 text-violet-500" />
                {t('Ad Impressions', 'মোট ইমপ্রেশন')}
              </p>
              <p className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {analytics.totalImpressions}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-1">
              <p className="text-[11px] font-semibold text-zinc-500 flex items-center gap-1">
                <MousePointerClick className="h-3.5 w-3.5 text-sky-500" />
                {t('Clicks / CTR', 'ক্লিক ও CTR')}
              </p>
              <p className="font-display text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {analytics.totalClicks}{' '}
                <span className="text-xs font-mono text-zinc-500">
                  ({analytics.ctr.toFixed(1)}%)
                </span>
              </p>
            </div>
          </div>

          {/* Google AdSense Web Readiness Diagnostics */}
          <div className="rounded-2xl border border-sky-200 dark:border-sky-800/60 bg-sky-50/50 dark:bg-sky-950/20 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <Activity className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                {t('Google AdSense Web Readiness & Why Preview Shows Fallback', 'Google AdSense স্ট্যাটাস ও ডায়াগনস্টিকস')}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openSpotlightModal('preview')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-3 py-1.5 text-xs font-semibold hover:opacity-90"
                >
                  <Video className="h-3.5 w-3.5" />
                  {t('Preview Interstitial Ad Break', 'ইন্টারস্টিশিয়াল প্রিভিউ')}
                </button>
                <a
                  href="/ads.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-sky-300 dark:border-sky-700 px-3 py-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 hover:bg-sky-100/60 dark:hover:bg-sky-900/30"
                >
                  /ads.txt
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between">
                <span>Publisher ID (ca-pub)</span>
                <span
                  className={`font-mono font-bold ${
                    adsenseDiagnostics.hasValidPub ? 'text-emerald-600' : 'text-rose-500'
                  }`}
                >
                  {adsenseDiagnostics.hasValidPub ? 'VALID' : 'MISSING'}
                </span>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between">
                <span>Feed Slot ID</span>
                <span
                  className={`font-mono font-bold ${
                    adsenseDiagnostics.hasFeedSlot ? 'text-emerald-600' : 'text-amber-500'
                  }`}
                >
                  {adsenseDiagnostics.hasFeedSlot ? 'READY' : 'NOT SET'}
                </span>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between">
                <span>Right Rail Slot ID</span>
                <span
                  className={`font-mono font-bold ${
                    adsenseDiagnostics.hasRailSlot ? 'text-emerald-600' : 'text-amber-500'
                  }`}
                >
                  {adsenseDiagnostics.hasRailSlot ? 'READY' : 'NOT SET'}
                </span>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex items-center justify-between">
                <span>Interstitial Slot ID</span>
                <span
                  className={`font-mono font-bold ${
                    adsenseDiagnostics.hasInterstitialSlot ? 'text-emerald-600' : 'text-amber-500'
                  }`}
                >
                  {adsenseDiagnostics.hasInterstitialSlot ? 'READY' : 'FALLBACK'}
                </span>
              </div>
            </div>

            {(!adsenseDiagnostics.hasFeedSlot || !adsenseDiagnostics.hasRailSlot || adsenseDiagnostics.isPreviewOrLocal) && (
              <div className="rounded-xl border border-amber-300/80 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                <div className="space-y-1.5">
                  <p className="font-semibold">
                    {t(
                      `Why AdSense Ads May Not Show Yet (${adsenseDiagnostics.host || 'localhost'})`,
                      `AdSense বিজ্ঞাপন কেন এখনো দেখাচ্ছে না (${adsenseDiagnostics.host || 'localhost'})`
                    )}
                  </p>
                  <ul className="list-disc pl-4 text-[11px] leading-relaxed space-y-0.5">
                    {(!adsenseDiagnostics.hasFeedSlot || !adsenseDiagnostics.hasRailSlot) && (
                      <li>
                        {t(
                          'Missing Display Ad Unit Slot IDs: In Google AdSense -> Ads -> By ad unit -> Display ads, create units for Feed & Right Rail, then paste their 10-digit Slot IDs below and click Save Monetization Settings.',
                          'স্লট আইডি দেওয়া হয়নি: Google AdSense -> Ads -> By ad unit -> Display ads থেকে ফিড ও রাইট রেইলের জন্য অ্যাড ইউনিট তৈরি করে নিচের ঘরগুলোতে ১০-সংখ্যার Slot ID বসিয়ে সংরক্ষণ করুন।'
                        )}
                      </li>
                    )}
                    <li>
                      {t(
                        'AdSense Site Approval: Ensure hsc-os.ai.studio is added & verified as "Ready" inside AdSense -> Sites (preview/localhost iframes do not serve live paid Google ads and automatically fall back to Sponsor/Affiliate cards).',
                        'ডোমেইন অনুমোদন: AdSense -> Sites সেকশনে আপনার ডোমেইন "Ready" থাকতে হবে। প্রিভিউ/লোকালহোস্ট লিংকে Google পেইড অ্যাড দেয় না—তাই ব্যাকআপ হিসেবে স্পন্সর/অ্যাফিলিয়েট কার্ড ও প্রো প্যাক চালু রাখা হয়েছে।'
                      )}
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {adsenseDiagnostics.adsTxtLine && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-[11px] font-mono">
                <span className="truncate">{adsenseDiagnostics.adsTxtLine}</span>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(adsenseDiagnostics.adsTxtLine);
                      setCopiedAdsTxt(true);
                      window.setTimeout(() => setCopiedAdsTxt(false), 1800);
                    } catch {
                      // ignore clipboard restriction
                    }
                  }}
                  className="text-violet-600 dark:text-violet-400 font-sans font-semibold hover:underline shrink-0"
                >
                  {copiedAdsTxt ? 'Copied!' : 'Copy /ads.txt line'}
                </button>
              </div>
            )}
          </div>

          {/* Pending Pro Order Verification Queue */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <Wallet className="h-4 w-4 text-emerald-500" />
                {t('Pro Membership TrxID Verification Queue', 'প্রো সদস্য পেমেন্ট যাচাই তালিকা')}
              </h3>
              <span className="text-xs font-mono text-zinc-500">
                {pendingOrders.length} {t('pending', 'অপেক্ষমান')}
              </span>
            </div>

            {orders.length === 0 ? (
              <p className="text-xs text-zinc-500">
                {t('No Pro subscription orders received yet.', 'এখনো কোনো প্রো সাবস্ক্রিপশন অর্ডার আসেনি।')}
              </p>
            ) : (
              <div className="space-y-2.5">
                {orders.slice(0, 20).map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 text-xs">
                      <p className="font-bold text-zinc-950 dark:text-zinc-50">
                        {ord.user_name} · {ord.plan_id === 'season' ? 'Season (180d)' : 'Monthly (30d)'} · ৳
                        {ord.amount_bdt}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500">
                        {ord.payment_method} · {ord.sender_number} · TrxID: {ord.trx_id} ·{' '}
                        {formatRelativeTime(ord.created_at)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {ord.status === 'pending' ? (
                        <>
                          <button
                            type="button"
                            disabled={reviewingOrderId === ord.id}
                            onClick={() => void handleReviewOrder(ord, 'approved')}
                            className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 px-3 py-1.5 text-xs font-semibold text-white"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {t('Approve & Grant Pro', 'অনুমোদন ও প্রো দিন')}
                          </button>
                          <button
                            type="button"
                            disabled={reviewingOrderId === ord.id}
                            onClick={() => void handleReviewOrder(ord, 'rejected')}
                            className="inline-flex items-center gap-1 rounded-xl border border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 px-3 py-1.5 text-xs font-semibold"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            {t('Reject', 'বাতিল')}
                          </button>
                        </>
                      ) : (
                        <span
                          className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                            ord.status === 'approved'
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {ord.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hidden Admin Payout Vault */}
          <form
            onSubmit={handleSavePayoutVault}
            className="rounded-2xl border border-amber-300/70 dark:border-amber-800/60 bg-amber-50/40 dark:bg-amber-950/15 p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                  <Lock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  {t('Hidden Receiving Wallet Vault (Admin-Only)', 'গোপন পেমেন্ট নম্বর ভল্ট (শুধু অ্যাডমিন)')}
                </h3>
                <p className="text-[11px] text-zinc-500 mt-0.5">
                  {t(
                    'Students never see raw numbers—only masked badges like 018••••4505.',
                    'শিক্ষার্থীরা কখনো আসল নম্বর দেখবে না—শুধু মাস্ক করা নম্বর দেখানো হবে।'
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowRawSecrets((v) => !v)}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-[11px] font-semibold"
              >
                {showRawSecrets ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showRawSecrets ? t('Mask Numbers', 'লুকান') : t('Reveal Numbers', 'দেখুন')}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  bKash Number ({maskWalletNumber(secretBkash || payoutSecrets?.bkash_number || '')})
                </label>
                <input
                  type={showRawSecrets ? 'text' : 'password'}
                  value={secretBkash}
                  onChange={(e) => setSecretBkash(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Nagad Number ({maskWalletNumber(secretNagad || payoutSecrets?.nagad_number || '') || settings.nagad_masked})
                </label>
                <input
                  type={showRawSecrets ? 'text' : 'password'}
                  value={secretNagad}
                  onChange={(e) => setSecretNagad(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Rocket Number (Optional)
                </label>
                <input
                  type={showRawSecrets ? 'text' : 'password'}
                  value={secretRocket}
                  onChange={(e) => setSecretRocket(e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingSecrets}
                className="rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-60 px-4 py-2 text-xs font-semibold text-white"
              >
                {savingSecrets
                  ? t('Updating Vault...', 'আপডেট হচ্ছে...')
                  : t('Save Hidden Wallet Vault', 'গোপন ভল্ট সংরক্ষণ করুন')}
              </button>
            </div>
          </form>

          {/* AdSense, Hosted Payment Links & Pricing Configuration */}
          <form
            onSubmit={handleSaveSettings}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <Settings2 className="h-4 w-4 text-violet-500" />
                {t('AdSense, Hosted Payment Links & Pricing', 'AdSense, হোস্টেড লিংক ও মূল্য সেটিংস')}
              </h3>
              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cfgAdsEnabled}
                    onChange={(e) => setCfgAdsEnabled(e.target.checked)}
                    className="rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
                  />
                  {t('Enable Ads for Free Users', 'বিজ্ঞাপন চালু রাখুন')}
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cfgInterstitialEnabled}
                    onChange={(e) => setCfgInterstitialEnabled(e.target.checked)}
                    className="rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
                  />
                  {t('Enable Interstitial Spotlights', 'ইন্টারস্টিশিয়াল চালু রাখুন')}
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Google AdSense Publisher ID
                </label>
                <input
                  type="text"
                  value={cfgAdsenseClient}
                  onChange={(e) => setCfgAdsenseClient(e.target.value)}
                  placeholder="ca-pub-1234567890123456"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Feed Ad Slot ID
                </label>
                <input
                  type="text"
                  value={cfgSlotFeed}
                  onChange={(e) => setCfgSlotFeed(e.target.value)}
                  placeholder="1234567890"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Right Rail Ad Slot ID
                </label>
                <input
                  type="text"
                  value={cfgSlotRail}
                  onChange={(e) => setCfgSlotRail(e.target.value)}
                  placeholder="0987654321"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Interstitial Ad Slot ID
                </label>
                <input
                  type="text"
                  value={cfgSlotInterstitial}
                  onChange={(e) => setCfgSlotInterstitial(e.target.value)}
                  placeholder="Optional web unit ID"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Hosted bKash Payment Link (https://...)
                </label>
                <input
                  type="url"
                  value={cfgHostedBkash}
                  onChange={(e) => setCfgHostedBkash(e.target.value)}
                  placeholder="https://shop.bkash.com/your-link (optional)"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  Hosted Nagad Payment Link (https://...)
                </label>
                <input
                  type="url"
                  value={cfgHostedNagad}
                  onChange={(e) => setCfgHostedNagad(e.target.value)}
                  placeholder="https://... (optional)"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  {t('Monthly Price (BDT)', 'মাসিক মূল্য (টাকা)')}
                </label>
                <input
                  type="number"
                  min={1}
                  value={cfgMonthlyBdt}
                  onChange={(e) => setCfgMonthlyBdt(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  {t('Season Price (BDT)', 'সিজন মূল্য (টাকা)')}
                </label>
                <input
                  type="number"
                  min={1}
                  value={cfgSeasonBdt}
                  onChange={(e) => setCfgSeasonBdt(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                  {t('Reward Pass Hours', 'ফ্রি পাস সময় (ঘণ্টা)')}
                </label>
                <input
                  type="number"
                  min={1}
                  max={168}
                  value={cfgRewardHours}
                  onChange={(e) => setCfgRewardHours(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                />
              </div>
            </div>

            {/* Automatic Ad Sync & Auto-Pilot Controls */}
            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-1.5">
                  <RefreshCw className="h-3.5 w-3.5 text-emerald-500" />
                  {t('Automatic Ad Sync & Auto-Controller', 'স্বয়ংক্রিয় বিজ্ঞাপন সিঙ্ক ও অটো-কন্ট্রোল')}
                </p>
                <span className="text-[11px] text-zinc-500">
                  {t(
                    `${activeAds.length} active ad(s) synced · AdSense Auto Ads ${cfgAdsenseAutoAds ? 'ON' : 'OFF'}`,
                    `${activeAds.length}টি সক্রিয় বিজ্ঞাপন সিঙ্কড · AdSense অটো অ্যাড ${cfgAdsenseAutoAds ? 'চালু' : 'বন্ধ'}`
                  )}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cfgAutoSyncEnabled}
                    onChange={(e) => setCfgAutoSyncEnabled(e.target.checked)}
                    className="rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
                  />
                  {t('Auto-Sync & Rotate Available Ads', 'উপলব্ধ বিজ্ঞাপন অটো-সিঙ্ক ও রোটেট করুন')}
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cfgAdsenseAutoAds}
                    onChange={(e) => setCfgAdsenseAutoAds(e.target.checked)}
                    className="rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
                  />
                  {t('Google AdSense Auto Ads', 'Google AdSense অটো অ্যাডস')}
                </label>
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cfgAutoHideUnfilled}
                    onChange={(e) => setCfgAutoHideUnfilled(e.target.checked)}
                    className="rounded border-zinc-300 text-violet-600 focus:ring-violet-500"
                  />
                  {t('Auto-Hide Unfilled Slots', 'ফাঁকা অ্যাড স্লট অটো-লুকান')}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                    {t('Priority Mode', 'প্রায়োরিটি মোড')}
                  </label>
                  <select
                    value={cfgSourceMode}
                    onChange={(e) => setCfgSourceMode(e.target.value as AdSourceMode)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
                  >
                    <option value="auto">{t('Auto (Best Available + Fallback)', 'অটো (সেরা উপলব্ধ + ফলব্যাক)')}</option>
                    <option value="adsense_first">{t('AdSense First (Sponsor Fallback)', 'AdSense আগে (স্পন্সর ফলব্যাক)')}</option>
                    <option value="sponsors_first">{t('Sponsors First (AdSense Fallback)', 'স্পন্সর আগে (AdSense ফলব্যাক)')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                    {t('Auto-Rotate Interval (sec)', 'অটো-রোটেশন সময় (সেকেন্ড)')}
                  </label>
                  <input
                    type="number"
                    min={15}
                    max={300}
                    value={cfgRotationSeconds}
                    onChange={(e) => setCfgRotationSeconds(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-zinc-500 mb-1">
                    {t('Optional External JSON Ad Feed URL (https://...)', 'ঐচ্ছিক রিমোট JSON অ্যাড ফিড লিংক (https://...)')}
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={cfgAdFeedUrl}
                      onChange={(e) => setCfgAdFeedUrl(e.target.value)}
                      placeholder="https://example.com/hsc-ads.json (optional)"
                      className="flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
                    />
                    <button
                      type="button"
                      disabled={testingFeed}
                      onClick={() => void handleTestRemoteFeed()}
                      className="shrink-0 rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900 disabled:opacity-50"
                    >
                      {testingFeed ? '...' : t('Test Sync', 'সিঙ্ক পরীক্ষা')}
                    </button>
                  </div>
                </div>
              </div>

              {feedTestResult && (
                <p className="text-[11px] text-sky-700 dark:text-sky-300 font-medium">
                  {feedTestResult}
                </p>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={savingSettings}
                className="rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-60 px-5 py-2 text-xs font-semibold text-white transition-colors"
              >
                {savingSettings
                  ? t('Saving...', 'সংরক্ষণ হচ্ছে...')
                  : t('Save Monetization Settings', 'সেটিংস সংরক্ষণ করুন')}
              </button>
            </div>
          </form>

          {/* Sponsor, Affiliate & Video Spotlight Campaign Builder */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 flex items-center gap-2">
                <Plus className="h-4 w-4 text-violet-500" />
                {t('Create Sponsor, Affiliate or Video Spotlight Ad', 'নতুন স্পন্সর / ভিডিও স্পটলাইট যোগ করুন')}
              </h3>
              <button
                type="button"
                disabled={seedingStarterAds}
                onClick={() => void handleSeedStarterAds()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/70 disabled:opacity-60"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {seedingStarterAds
                  ? t('Loading Starter Pack...', 'চালু হচ্ছে...')
                  : t('Load Ready HSC Sponsor & Affiliate Pack', 'রেডি HSC স্পন্সর প্যাক লোড করুন')}
              </button>
            </div>

            <form onSubmit={handleCreateAd} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={adSponsor}
                onChange={(e) => setAdSponsor(e.target.value)}
                placeholder={t('Sponsor / Store Name (e.g. Rokomari)', 'স্পন্সর নাম (যেমন: রকমারি)')}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                value={adTitle}
                onChange={(e) => setAdTitle(e.target.value)}
                placeholder={t('Headline (e.g. HSC Test Paper 25% Off)', 'শিরোনাম (যেমন: টেস্ট পেপারে ২৫% ছাড়)')}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
              />
              <input
                type="url"
                required
                value={adCtaUrl}
                onChange={(e) => setAdCtaUrl(e.target.value)}
                placeholder="CTA URL (https://...)"
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
              />
              <input
                type="text"
                required
                value={adDesc}
                onChange={(e) => setAdDesc(e.target.value)}
                placeholder={t('Short pitch or offer details', 'সংক্ষিপ্ত বিবরণ বা অফারের তথ্য')}
                className="sm:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={adCtaLabel}
                onChange={(e) => setAdCtaLabel(e.target.value)}
                placeholder={t('CTA Button (e.g. Claim Discount)', 'বাটন টেক্সট (যেমন: অর্ডার করুন)')}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
              />

              <input
                type="url"
                value={adVideoUrl}
                onChange={(e) => setAdVideoUrl(e.target.value)}
                placeholder="Optional MP4/YouTube URL (https://...)"
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-mono"
              />

              <select
                value={adPlacement}
                onChange={(e) => setAdPlacement(e.target.value as AdPlacement)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
              >
                <option value="feed">{t('Placement: Study Feed', 'প্লেসমেন্ট: স্টাডি ফিড')}</option>
                <option value="rail">{t('Placement: Right Rail', 'প্লেসমেন্ট: ডান সাইডবার')}</option>
                <option value="games">{t('Placement: Break Arena', 'প্লেসমেন্ট: ব্রেক এরিনা')}</option>
                <option value="formulas">{t('Placement: Formula Vault', 'প্লেসমেন্ট: সূত্র ভাণ্ডার')}</option>
                <option value="interstitial">{t('Placement: Interstitial Spotlight', 'প্লেসমেন্ট: ইন্টারস্টিশিয়াল স্পটলাইট')}</option>
              </select>

              <select
                value={adCategory}
                onChange={(e) => setAdCategory(e.target.value as AdCategory)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
              >
                <option value="Sponsor">Sponsor</option>
                <option value="Video Spotlight">Video Spotlight</option>
                <option value="Affiliate">Affiliate</option>
                <option value="Course">Course</option>
              </select>

              <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
                <input
                  type="text"
                  value={adPriceBadge}
                  onChange={(e) => setAdPriceBadge(e.target.value)}
                  placeholder={t('Badge (20% OFF)', 'ব্যাজ (যেমন: 20% OFF)')}
                  className="flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
                />
                <input
                  type="number"
                  min={0}
                  value={adCpmBdt}
                  onChange={(e) => setAdCpmBdt(e.target.value)}
                  placeholder="CPM ৳"
                  title={t('Estimated CPM in BDT per 1,000 impressions', 'প্রতি ১,০০০ ইমপ্রেশনে সম্ভাব্য টাকা')}
                  className="w-28 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-2 text-xs font-mono"
                />
                <button
                  type="submit"
                  disabled={creatingAd}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:opacity-90 disabled:opacity-60 px-4 py-2 text-xs font-semibold shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  {creatingAd
                    ? t('Publishing...', 'প্রকাশ হচ্ছে...')
                    : t('Publish Live Ad', 'লাইভ বিজ্ঞাপন প্রকাশ করুন')}
                </button>
              </div>
            </form>

            {ads.length > 0 && (
              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
                {ads.map((ad) => {
                  const isRemote = isRemoteSyncedAd(ad);
                  const adCtr =
                    ad.impressions > 0 ? ((ad.clicks / ad.impressions) * 100).toFixed(1) : '0.0';
                  const adEstBdt = ((ad.impressions / 1000) * (ad.estimated_cpm_bdt || 0)).toFixed(2);
                  return (
                    <div
                      key={ad.id}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                              ad.active
                                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                            }`}
                          >
                            {isRemote
                              ? t('Auto Feed', 'অটো ফিড')
                              : ad.active
                                ? t('Active', 'সক্রিয়')
                                : t('Paused', 'স্থগিত')}
                          </span>
                          <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                            {ad.category} · {ad.placement}
                          </span>
                          <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                            {ad.title} ({ad.sponsor_name})
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-zinc-500">
                          {isRemote
                            ? t('Synced automatically from external JSON ad feed', 'রিমোট JSON অ্যাড ফিড থেকে স্বয়ংক্রিয়ভাবে সিঙ্ক হয়েছে')
                            : `${ad.impressions} views · ${ad.clicks} clicks · ${adCtr}% CTR · Est. ৳${adEstBdt}`}
                        </p>
                      </div>

                      {!isRemote && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => void toggleSponsorAdActive(currentUser, ad.id, !ad.active)}
                            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-[11px] font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900"
                          >
                            {ad.active ? (
                              <>
                                <Pause className="h-3 w-3" />
                                {t('Pause', 'বিরতি')}
                              </>
                            ) : (
                              <>
                                <Play className="h-3 w-3" />
                                {t('Resume', 'চালু')}
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteSponsorAd(currentUser, ad.id)}
                            aria-label={t('Delete campaign', 'বিজ্ঞাপন মুছুন')}
                            className="rounded-lg border border-rose-200 dark:border-rose-900/50 p-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      <SponsorInterstitialModal
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onRewardEarned={handleSpotlightReward}
        rewardLabelEn={
          spotlightMode === 'preview'
            ? 'Close Preview'
            : spotlightMode === 'ai_pack'
              ? 'Unlock Pro AI Mock & PDF Packs'
              : `Claim ${settings.rewarded_pass_hours}h Ad-Free Pass`
        }
        rewardLabelBn={
          spotlightMode === 'preview'
            ? 'প্রিভিউ বন্ধ করুন'
            : spotlightMode === 'ai_pack'
              ? 'প্রো AI প্যাক আনলক করুন'
              : `${settings.rewarded_pass_hours} ঘণ্টার প্রো পাস সংগ্রহ করুন`
        }
        settings={settings}
        ads={ads}
        appLang={appLang}
        preferredAd={spotlightAdTarget}
        isPro={hasPro}
        allowPreview={spotlightMode === 'preview'}
      />
    </div>
  );
}
