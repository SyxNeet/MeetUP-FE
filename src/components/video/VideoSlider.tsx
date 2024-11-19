import Fade from 'embla-carousel-fade';
import { clone, pullAt } from 'lodash';
import {
    forwardRef,
    lazy,
    MouseEventHandler,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from 'react';
import React from 'react';

import { Assets } from '@/assets';
import useWindowSize from '@/common/hook/useWindowSize';
import { IShortVideo } from '@/features/home/interfaces';

import Button from '../base/Button/Button';
import Carousel, { ICarouselHandle } from '../base/Carousel/Carousel';
import { Icon } from '../base/icon/icon';
import Modal, { IModalRef } from '../modal/Modal';

interface IProps {
    videos: IShortVideo[];
}
export interface VideoSliderRef {
    open: (index: number) => void;
}

const VideoSlider = forwardRef<VideoSliderRef, IProps>((props: IProps, ref) => {
    const modalRef = useRef<IModalRef | null>(null);
    const carouselRef = useRef<ICarouselHandle>(null);
    const [videos, setVideos] = useState(props.videos);

    useImperativeHandle(
        ref,
        () => ({
            open: (index) => {
                const item = props.videos[index];
                const newVideos = clone(props.videos);
                pullAt(newVideos, index);
                newVideos.unshift(item);
                setVideos(newVideos);
                modalRef.current?.open();
            },
        }),
        [modalRef]
    );

    return (
        <Modal
            ref={modalRef}
            className="!p-0"
            modalClassName="!bg-transparent !top-[unset] !left-[unset] !w-[unset] !translate-x-0 !translate-y-0 !shadow-none"
            contentComponent={({ close }) => (
                <div className="max-w-screen-xl ">
                    <Carousel
                        ref={carouselRef}
                        slides={videos}
                        option={{}}
                        pluginType={[Fade()]}
                        hideDot
                        showArrow
                        buttonSize={50}
                    >
                        {({ data, selectedIndex, index }) => {
                            return (
                                <div className="flex-center ">
                                    <LazyVideoItem
                                        video={data}
                                        isPaused={selectedIndex !== index}
                                    />
                                </div>
                            );
                        }}
                    </Carousel>
                    <Button
                        onClick={close}
                        className="absolute right-[10px] top-[10px]  cursor-pointer rounded-full hover:text-greyScale-5 "
                    >
                        <div className="relative h-[50px] w-[50px] flex-center">
                            <div className="absolute inset-0 h-full w-full rounded-full bg-black opacity-30" />
                            <Icon
                                url={Assets.closeIcon.src}
                                className="aspect-square text-white"
                                size={30}
                            />
                        </div>
                    </Button>
                </div>
            )}
        />
    );
});

const LazyVideoItem = lazy(() => Promise.resolve({ default: VideoItem }));
const VideoItem = (props: { video: IShortVideo; isPaused?: boolean }) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isShowPanel, setIsShowPanel] = useState(false);
    const { isMobile } = useWindowSize();

    const timerId = useRef<NodeJS.Timeout>();

    const togglePlayPause: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleRewind: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();

        if (videoRef.current) {
            videoRef.current.currentTime -= 10; // Rewind 10 seconds
        }
    };

    const handleFastForward: MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        if (videoRef.current) {
            videoRef.current.currentTime += 10; // Fast forward 10 seconds
        }
    };

    const clearTimeOut = () => {
        timerId.current && clearTimeout(timerId.current);
    };

    useEffect(() => {
        if (props.isPaused) {
            setIsPlaying(false);
            videoRef.current?.pause();
        } else {
            if (videoRef.current) {
                videoRef.current.currentTime = 0; // Set the video time to the start
                videoRef.current.play().catch((error) => {
                    console.error('Failed to play the video:', error);
                });
            }
        }

        return () => {
            clearTimeOut();
        };
    }, [props.isPaused]);

    return (
        <div
            className="group "
            onMouseEnter={() => setIsShowPanel(true)}
            onMouseLeave={() => setIsShowPanel(false)}
        >
            <video
                ref={videoRef}
                src={props.video.preview}
                className="aspect-[530/930] h-[100vh] w-auto"
                loop
                controls
                disablePictureInPicture
                onPause={() => {
                    setIsPlaying(false);
                }}
                onPlay={() => {
                    setIsPlaying(true);
                }}
                controlsList="nodownload nofullscreen noplaybackrate"
            />
            {!isMobile && (
                <div
                    className="absolute left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] gap-5 opacity-100 transition-opacity duration-150 flex-center max-md:hidden"
                    style={{
                        opacity: isShowPanel || !isPlaying ? 1 : 0,
                    }}
                >
                    <Button
                        className="relative  border !p-6"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleRewind(e);
                        }}
                        onTouchStart={(e: any) => {
                            e.stopPropagation();
                            handleRewind(e);
                        }}
                    >
                        <div className="absolute inset-0 h-full w-full rounded-full bg-black opacity-10" />
                        <Icon url={Assets.timeBackwardIcon.src} size={30} className="text-white" />
                    </Button>

                    <Button onClick={togglePlayPause} className="relative  border !p-6">
                        <div className="absolute inset-0 h-full w-full rounded-full bg-black opacity-10" />
                        <Icon
                            url={isPlaying ? Assets.pauseIcon.src : Assets.playIcon.src}
                            size={32}
                            className="text-white"
                        />
                    </Button>

                    <Button
                        className="relative  border !p-6"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleFastForward(e);
                        }}
                        onTouchStart={(e: any) => {
                            e.stopPropagation();
                            handleFastForward(e);
                        }}
                    >
                        <div className="absolute inset-0 h-full w-full rounded-full bg-black opacity-10 " />
                        <Icon url={Assets.timeForwardIcon.src} size={30} className="text-white" />
                    </Button>
                </div>
            )}
        </div>
    );
};
VideoSlider.displayName = 'VideoSlider';
export default VideoSlider;
