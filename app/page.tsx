import React from 'react';
import { HeroDusk } from '@/components/hero/HeroDusk';
import { ShopWindow } from '@/components/chapters/ShopWindow';
import { Lookbook } from '@/components/chapters/Lookbook';
import { StillHour } from '@/components/chapters/StillHour';
import { Sodium } from '@/components/chapters/Sodium';
import { Dawn } from '@/components/chapters/Dawn';
import { ChapterObserver } from '@/components/chapters/ChapterObserver';

export default function HomePage() {
  return (
    <>
      <ChapterObserver />
      <HeroDusk />
      <ShopWindow />
      <Lookbook />
      <StillHour />
      <Sodium />
      <Dawn />
    </>
  );
}
