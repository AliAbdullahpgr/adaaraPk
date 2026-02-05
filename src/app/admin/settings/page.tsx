"use client";

import { useState, useEffect } from "react";
import { Save, RefreshCw, Settings, Store, MessageSquare, FileText } from "lucide-react";
import toast from "react-hot-toast";
import { api } from "~/trpc/react";
import { Button } from "~/components/ui/Button";
import { Input } from "~/components/ui/Input";
import { Textarea } from "~/components/ui/Textarea";
import { SettingsSkeleton } from "~/components/ui/Skeleton";

export default function AdminSettingsPage() {
  const [siteName, setSiteName] = useState("");
  const [tagline, setTagline] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");
  const [aboutText, setAboutText] = useState("");
  const [heroTitle, setHeroTitle] = useState("");
  const [heroSubtitle, setHeroSubtitle] = useState("");

  const utils = api.useUtils();
  const { data: settings, isLoading } = api.settings.get.useQuery();

  useEffect(() => {
    if (settings) {
      setSiteName(settings.siteName ?? "");
      setTagline(settings.tagline ?? "");
      setWhatsapp(settings.whatsapp ?? "");
      setInstagram(settings.instagram ?? "");
      setFacebook(settings.facebook ?? "");
      setAboutText(settings.aboutText ?? "");
      setHeroTitle(settings.heroTitle ?? "");
      setHeroSubtitle(settings.heroSubtitle ?? "");
    }
  }, [settings]);

  const updateSettings = api.settings.update.useMutation({
    onSuccess: () => {
      void utils.settings.get.invalidate();
      toast.success("Settings saved successfully");
    },
    onError: () => toast.error("Failed to save settings"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    updateSettings.mutate({
      siteName: siteName.trim() || undefined,
      tagline: tagline.trim() || undefined,
      whatsapp: whatsapp.trim() || undefined,
      instagram: instagram.trim() || undefined,
      facebook: facebook.trim() || undefined,
      aboutText: aboutText.trim() || undefined,
      heroTitle: heroTitle.trim() || undefined,
      heroSubtitle: heroSubtitle.trim() || undefined,
    });
  };

  const handleReset = () => {
    if (settings) {
      setSiteName(settings.siteName ?? "");
      setTagline(settings.tagline ?? "");
      setWhatsapp(settings.whatsapp ?? "");
      setInstagram(settings.instagram ?? "");
      setFacebook(settings.facebook ?? "");
      setAboutText(settings.aboutText ?? "");
      setHeroTitle(settings.heroTitle ?? "");
      setHeroSubtitle(settings.heroSubtitle ?? "");
      toast.success("Changes reverted");
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-charcoal">
            Site Settings
          </h1>
          <p className="text-charcoal-500 mt-1">Configure your AdaaraPk store settings</p>
        </div>
        <div className="bg-white rounded-2xl border border-charcoal/5 p-6">
          <SettingsSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald/25">
          <Settings className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold text-charcoal">
            Site Settings
          </h1>
          <p className="text-charcoal-500 mt-1">Configure your AdaaraPk store settings</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Brand Settings */}
        <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-3 border-b border-charcoal/5 pb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center">
              <Store className="h-5 w-5 text-emerald" />
            </div>
            <div>
              <h2 className="font-semibold text-charcoal">Brand Settings</h2>
              <p className="text-sm text-charcoal-500">Your store identity</p>
            </div>
          </div>

          <Input
            label="Site Name"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            placeholder="AdaaraPk"
          />

          <Input
            label="Tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Comfort · Quality · Honest Pricing"
          />
        </div>

        {/* Hero Section */}
        <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-3 border-b border-charcoal/5 pb-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
              <FileText className="h-5 w-5 text-gold" />
            </div>
            <div>
              <h2 className="font-semibold text-charcoal">Hero Section</h2>
              <p className="text-sm text-charcoal-500">Homepage banner content</p>
            </div>
          </div>

          <Input
            label="Hero Title"
            value={heroTitle}
            onChange={(e) => setHeroTitle(e.target.value)}
            placeholder="AdaaraPk"
          />

          <Input
            label="Hero Subtitle"
            value={heroSubtitle}
            onChange={(e) => setHeroSubtitle(e.target.value)}
            placeholder="Everyday Pakistani wear for confident women"
          />
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-3 border-b border-charcoal/5 pb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <MessageSquare className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <h2 className="font-semibold text-charcoal">Contact Information</h2>
              <p className="text-sm text-charcoal-500">How customers can reach you</p>
            </div>
          </div>

          <Input
            label="WhatsApp Number"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="03188539704"
            helperText="Pakistani format without country code"
          />

          <Input
            label="Instagram"
            value={instagram}
            onChange={(e) => setInstagram(e.target.value)}
            placeholder="@adaraa.pk"
          />

          <Input
            label="Facebook (Optional)"
            value={facebook}
            onChange={(e) => setFacebook(e.target.value)}
            placeholder="AdaaraPk"
          />
        </div>

        {/* About Section */}
        <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-6 space-y-5">
          <div className="flex items-center gap-3 border-b border-charcoal/5 pb-4">
            <div className="w-10 h-10 rounded-xl bg-charcoal/10 flex items-center justify-center">
              <FileText className="h-5 w-5 text-charcoal" />
            </div>
            <div>
              <h2 className="font-semibold text-charcoal">About Section</h2>
              <p className="text-sm text-charcoal-500">Tell your brand story</p>
            </div>
          </div>

          <Textarea
            label="About Text"
            value={aboutText}
            onChange={(e) => setAboutText(e.target.value)}
            placeholder="AdaaraPk is a women's clothing brand from Multan, Pakistan. With over 4 years of experience, we provide everyday Pakistani wear that combines comfort, quality, and honest pricing..."
            rows={6}
            helperText="This text appears in the About section on the homepage"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={handleReset}
            className="flex-1"
          >
            <RefreshCw className="h-4 w-4" />
            Reset Changes
          </Button>
          <Button
            type="submit"
            variant="primary"
            className="flex-1"
            isLoading={updateSettings.isPending}
          >
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
