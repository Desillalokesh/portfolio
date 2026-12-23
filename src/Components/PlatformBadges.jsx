import { TbBrandAndroid, TbDeviceMobile, TbWorld } from "react-icons/tb";

const PLATFORM_ICONS = {
    Web: TbWorld,
    Mobile: TbDeviceMobile,
    Android: TbBrandAndroid,
};

const PlatformBadges = ({ platforms = [] }) =>
    platforms.map((platform) => {
        const Icon = PLATFORM_ICONS[platform];
        return (
            <span
                key={platform}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-xs text-white/85"
            >
                <Icon aria-hidden="true" className="h-3.5 w-3.5 text-cyan-300" />
                {platform}
            </span>
        );
    });

export default PlatformBadges;
