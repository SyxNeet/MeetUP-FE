import { useRef } from 'react';
interface IProps {
    url: string;
}

const VideoThumbnail = (props: IProps) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    return (
        <div className="cursor-pointer rounded-full border border-greyScale p-[6px]">
            <div className="overflow-hidden rounded-full">
                <div className="relative h-[60px] min-h-[60px] min-w-[60px]">
                    <video
                        ref={videoRef}
                        src={props.url}
                        width={60}
                        height={60}
                        className="h-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
};

export default VideoThumbnail;
