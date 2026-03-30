import Image from 'next/image';

export default function OverlayImage({img}) {
    console.log("img", img);
    return (
        <div className="w-full h-[400px] relative z-0">
            <Image
            src={img.src}
            alt={img.alt}
            fill
            priority
            className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex items-center justify-center">
                <h1 className="text-white text-4xl md:text-5xl font-bold">
                    {img.title}
                </h1>
            </div>
        </div>
    )
}