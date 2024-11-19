'use client';
import NextImage, { ImageProps } from 'next/image';
import { MutableRefObject, useEffect, useState } from 'react';

interface IProps extends ImageProps {
    ref?: MutableRefObject<any>;
    fallbackImage?: string;
}

const fallbackImg = '/assets/images/fallbackImage.gif';
function Image(props: IProps) {
    const {
        src,
        fallbackImage = fallbackImg,
        style: imageStyle = {},
        draggable = false,
        ...rest
    } = props;
    const [imgSrc, setImgSrc] = useState<any>(src);
    const [isError, setIsError] = useState<boolean>(false);

    useEffect(() => {
        src && setImgSrc(src);
    }, [src]);

    return (
        <NextImage
            src={imgSrc || fallbackImage}
            {...rest}
            onError={() => {
                setIsError(true);
                setImgSrc(fallbackImage);
            }}
            priority={true}
            blurDataURL={fallbackImg}
            style={isError || !imgSrc ? { ...imageStyle, objectFit: 'cover' } : imageStyle}
            draggable={draggable}
        />
    );
}

export default Image;
