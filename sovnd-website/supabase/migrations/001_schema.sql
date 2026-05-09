-- ============================================
-- SOVND — Supabase Database Schema
-- Run this in your Supabase SQL editor
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────
-- PROFILES (extends Supabase auth.users)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name     TEXT,
  display_name  TEXT,
  email         TEXT UNIQUE NOT NULL,
  avatar_url    TEXT,
  role          TEXT DEFAULT 'artist' CHECK (role IN ('artist', 'label', 'manager', 'publisher', 'admin')),
  plan          TEXT DEFAULT 'artist' CHECK (plan IN ('artist', 'label', 'enterprise')),
  country       TEXT,
  spotify_url   TEXT,
  apple_url     TEXT,
  invited_by    UUID REFERENCES public.profiles(id),
  is_approved   BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- INVITE REQUESTS (before they have accounts)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.invite_requests (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name     TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  role          TEXT NOT NULL,
  spotify_url   TEXT,
  status        TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  notes         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at   TIMESTAMPTZ,
  reviewed_by   UUID REFERENCES public.profiles(id)
);

-- ─────────────────────────────────────────
-- ARTISTS (managed by labels)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.artists (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  bio           TEXT,
  avatar_url    TEXT,
  spotify_id    TEXT,
  apple_id      TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- RELEASES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.releases (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id        UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  artist_id       UUID REFERENCES public.artists(id),
  title           TEXT NOT NULL,
  type            TEXT DEFAULT 'single' CHECK (type IN ('single', 'ep', 'album')),
  genre           TEXT,
  language        TEXT DEFAULT 'English',
  description     TEXT,
  release_date    DATE,
  upc             TEXT,
  cover_url       TEXT,      -- Supabase Storage URL
  status          TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'processing', 'review', 'live', 'takedown')),
  platforms       TEXT[] DEFAULT ARRAY['spotify','apple_music','youtube_music','tiktok','amazon_music','deezer','tidal'],
  label_name      TEXT,
  copyright_year  INT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- TRACKS (within a release)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.tracks (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  release_id      UUID NOT NULL REFERENCES public.releases(id) ON DELETE CASCADE,
  owner_id        UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title           TEXT NOT NULL,
  track_number    INT DEFAULT 1,
  duration_sec    INT,
  isrc            TEXT,
  audio_url       TEXT,      -- Supabase Storage URL
  audio_size_mb   FLOAT,
  audio_format    TEXT,      -- wav, flac, mp3
  lyrics          TEXT,
  explicit        BOOLEAN DEFAULT FALSE,
  writers         TEXT[],
  producers       TEXT[],
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- ROYALTY SPLITS (per track)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.royalty_splits (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  track_id      UUID NOT NULL REFERENCES public.tracks(id) ON DELETE CASCADE,
  recipient_id  UUID REFERENCES public.profiles(id),
  recipient_name TEXT,        -- for external collaborators
  email         TEXT,
  percentage    FLOAT NOT NULL CHECK (percentage > 0 AND percentage <= 100),
  role          TEXT DEFAULT 'artist' CHECK (role IN ('artist', 'producer', 'writer', 'publisher'))
);

-- ─────────────────────────────────────────
-- ANALYTICS (stream counts per release per platform)
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.analytics (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  release_id    UUID NOT NULL REFERENCES public.releases(id) ON DELETE CASCADE,
  track_id      UUID REFERENCES public.tracks(id),
  platform      TEXT NOT NULL,
  country       TEXT,
  streams       BIGINT DEFAULT 0,
  listeners     BIGINT DEFAULT 0,
  saves         INT DEFAULT 0,
  playlist_adds INT DEFAULT 0,
  date          DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(release_id, platform, country, date)
);

-- ─────────────────────────────────────────
-- EARNINGS / ROYALTIES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.earnings (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  release_id    UUID REFERENCES public.releases(id),
  track_id      UUID REFERENCES public.tracks(id),
  platform      TEXT,
  country       TEXT,
  amount_usd    DECIMAL(10,4) NOT NULL DEFAULT 0,
  streams       BIGINT DEFAULT 0,
  period_start  DATE,
  period_end    DATE,
  status        TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'available', 'paid')),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- PAYOUTS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.payouts (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  amount_usd    DECIMAL(10,2) NOT NULL,
  method        TEXT NOT NULL,    -- payoneer, paypal, bank, wise
  status        TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'paid', 'failed')),
  reference     TEXT,
  period        TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  paid_at       TIMESTAMPTZ
);

-- ─────────────────────────────────────────
-- SMART LINKS
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.smart_links (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  release_id    UUID NOT NULL REFERENCES public.releases(id) ON DELETE CASCADE,
  slug          TEXT UNIQUE NOT NULL,
  clicks        INT DEFAULT 0,
  conversions   INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- PLAYLIST PITCHES
-- ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.playlist_pitches (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id      UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  release_id    UUID NOT NULL REFERENCES public.releases(id) ON DELETE CASCADE,
  playlist_name TEXT NOT NULL,
  platform      TEXT,
  followers     INT,
  status        TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- ─────────────────────────────────────────

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.releases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.earnings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.smart_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.playlist_pitches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.royalty_splits ENABLE ROW LEVEL SECURITY;

-- Profiles: users can only see/edit their own
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Releases: owners can CRUD their own
CREATE POLICY "Owners can manage releases" ON public.releases FOR ALL USING (auth.uid() = owner_id);

-- Tracks: owners can CRUD
CREATE POLICY "Owners can manage tracks" ON public.tracks FOR ALL USING (auth.uid() = owner_id);

-- Artists: owners can CRUD
CREATE POLICY "Owners can manage artists" ON public.artists FOR ALL USING (auth.uid() = owner_id);

-- Analytics: owners can read
CREATE POLICY "Owners can read analytics" ON public.analytics FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.releases WHERE releases.id = analytics.release_id AND releases.owner_id = auth.uid())
);

-- Earnings: owners can read
CREATE POLICY "Owners can read earnings" ON public.earnings FOR SELECT USING (auth.uid() = owner_id);

-- Payouts: owners can manage
CREATE POLICY "Owners can manage payouts" ON public.payouts FOR ALL USING (auth.uid() = owner_id);

-- Smart links: owners can manage
CREATE POLICY "Owners can manage smart links" ON public.smart_links FOR ALL USING (auth.uid() = owner_id);

-- Playlist pitches: owners can manage
CREATE POLICY "Owners can manage pitches" ON public.playlist_pitches FOR ALL USING (auth.uid() = owner_id);

-- ─────────────────────────────────────────
-- STORAGE BUCKETS
-- Run these in Supabase Storage section or SQL
-- ─────────────────────────────────────────

-- Audio files bucket (private — only owner can access)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'audio',
  'audio',
  FALSE,
  524288000, -- 500MB per file
  ARRAY['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/x-wav', 'audio/aiff']
) ON CONFLICT DO NOTHING;

-- Artwork bucket (public — cover images are public)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'artwork',
  'artwork',
  TRUE,
  10485760, -- 10MB
  ARRAY['image/jpeg', 'image/png', 'image/webp']
) ON CONFLICT DO NOTHING;

-- Storage RLS Policies
CREATE POLICY "Owners can upload audio" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'audio' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Owners can access own audio" ON storage.objects FOR SELECT
  USING (bucket_id = 'audio' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Owners can delete own audio" ON storage.objects FOR DELETE
  USING (bucket_id = 'audio' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Anyone can view artwork" ON storage.objects FOR SELECT
  USING (bucket_id = 'artwork');

CREATE POLICY "Owners can upload artwork" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'artwork' AND auth.uid()::text = (storage.foldername(name))[1]);

-- ─────────────────────────────────────────
-- TRIGGER: auto-create profile on signup
-- ─────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'display_name'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─────────────────────────────────────────
-- TRIGGER: updated_at auto-update
-- ─────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER releases_updated_at BEFORE UPDATE ON public.releases
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
