import React from 'react';
import { getLatestHarGharGitaVideos } from '@/lib/youtube';
import VideoWisdomClient from './VideoWisdomClient';

export default async function VideoWisdom({
  id = 'youtube-channel',
  limit = 6,
  heading = 'Our YouTube Channel',
  eyebrow = '@har_ghar_gita • Latest Uploads',
  showChannelTracks = true,
}: {
  id?: string;
  limit?: number;
  heading?: string;
  eyebrow?: string;
  showChannelTracks?: boolean;
}) {
  const videos = await getLatestHarGharGitaVideos(limit);
  return (
    <VideoWisdomClient
      id={id}
      videos={videos}
      heading={heading}
      eyebrow={eyebrow}
      showChannelTracks={showChannelTracks}
    />
  );
}
