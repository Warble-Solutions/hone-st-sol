import React from 'react';
import { getLatestHarGharGitaVideos } from '@/lib/youtube';
import VideoWisdomClient from './VideoWisdomClient';

export default async function VideoWisdom({
  limit = 6,
  heading = 'Our YouTube Channel',
  eyebrow = '@har_ghar_gita • Latest Uploads',
}: {
  limit?: number;
  heading?: string;
  eyebrow?: string;
}) {
  const videos = await getLatestHarGharGitaVideos(limit);
  return <VideoWisdomClient videos={videos} heading={heading} eyebrow={eyebrow} />;
}
