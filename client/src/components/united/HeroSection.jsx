import { RippleButton } from '../../components/ui/ripple-button';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../../lib/api';

const HeroSection = () => {
    const [banner, setBanner] = useState(null);

    useEffect(() => {
        axios.get(`${API_URL}/admin/banners/public`)
            .then(res => {
                if (res.data && res.data.length > 0) {
                    setBanner(res.data[0]);
                } else {
                    setBanner(null);
                }
            })
            .catch(() => setBanner(null));
    }, []);

    // ✅ CLEAN DEFAULT BANNER
    const fallbackBanner = {
        imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e", // clean grocery image
    };

    const activeBanner = banner?.imageUrl ? banner : fallbackBanner;

    return (
        <div className="bg-ud-primary text-white overflow-hidden relative">
            <div className="container mx-auto px-4 py-4 md:h-[400px] flex items-center justify-between relative">

                {/* Left Arrow */}
                <RippleButton className="hidden md:flex absolute left-4 w-10 h-10 rounded-full bg-white/20 items-center justify-center">
                    ←
                </RippleButton>

                {/* Text */}
                <div className="w-1/2 space-y-3">
                    <h2 className="text-xl md:text-5xl font-extrabold leading-tight">
                        Fresh Groceries
                        <br />
                        <span className="text-white/80 text-sm md:text-3xl">
                            Delivered in Minutes
                        </span>
                    </h2>
                </div>

                {/* ALWAYS SHOW IMAGE */}
                <div className="w-1/2 flex justify-end">
                    <img
                        src={activeBanner.imageUrl}
                        alt="Banner"
                        className="max-h-[300px] object-contain drop-shadow-2xl"
                    />
                </div>

                {/* Right Arrow */}
                <RippleButton className="hidden md:flex absolute right-4 w-10 h-10 rounded-full bg-white/20 items-center justify-center">
                    →
                </RippleButton>

            </div>
        </div>
    );
};

export default HeroSection;