import React from 'react';
import { Video } from 'lucide-react';

export const VideoLab: React.FC = () => {
  return (
    <div className="p-8 flex flex-col items-center gap-4 text-center">
      <Video size={48} className="opacity-30" />
      <h3 className="text-lg font-bold">Video Lab</h3>
      <p className="text-base-content/60 text-sm max-w-sm">
        Video processing requires server-side tools and is not available in this version.
        This feature transcribes yoga class recordings and generates teaching overviews.
      </p>
    </div>
  );
};
