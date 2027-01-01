import Image from 'next/image';
import { getTranslator } from '@/lib/locale-server';
import Scene from './scene';

export async function HeroArt() {
  const t = await getTranslator();
  return (
    <div className="hero-art">
      <Image
        src="/art/gilgame-world.webp"
        alt={t('手を振って迎える、水色のカメのキャラクター「ギルガメ」')}
        fill
        preload
        unoptimized
        className="hero-character"
      />
      <Scene />
    </div>
  );
}
