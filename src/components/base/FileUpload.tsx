import {
    ChangeEvent,
    ChangeEventHandler,
    DragEventHandler,
    FocusEventHandler,
    useId,
    useState,
} from 'react';

import uploadIcons from '@/assets/icons/upload-icon.svg';
import { MAX_FILE_SIZE } from '@/common/constants';
import { classNames } from '@/common/helpers';
import Image from '@/components/base/Image';
type Props = {
    value?: File;
    label: string;
    placeholder: string;
    disabled?: boolean;
    required?: boolean;
    error?: string;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    onBlur?: FocusEventHandler<HTMLInputElement>;
    name?: string;
    maxFileSize?: string;
};

export default function FileUpload({
    value,
    label,
    placeholder = '',
    required = false,
    disabled = false,
    onChange,
    onBlur,
    error,
    maxFileSize = '',
}: Props) {
    const elementId = useId();
    const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (onChange) onChange(e);
    };

    const handleOnDrop: DragEventHandler<HTMLElement> = (e) => {
        e.preventDefault();
        setIsDragOver(false);
        if (!e.dataTransfer?.files) return;
        onChange && onChange({ target: { files: e.dataTransfer.files as any } } as any);
    };

    const handleDragEnter: DragEventHandler<HTMLElement> = (e) => {
        preventDefault(e);
        setIsDragOver(true);
    };

    const preventDefault = (e: any) => {
        e.preventDefault();
    };
    const [isDragOver, setIsDragOver] = useState(false);
    return (
        <div className="w-full">
            <span
                className={classNames(
                    'mb-4 block',
                    'text-label text-neutral-1 font-[500]',
                    'font-medium',
                    'uppercase'
                )}
            >
                {label}
                {required ? <span className="ml-2 text-error">*</span> : ''}
            </span>
            <div
                className={classNames(
                    'border-neutral-4 relative border border-dashed',
                    'bg-neutral-8 rounded-[6px]',
                    'px-[28px] py-[16px] md:px-[32px] md:py-[24px]',
                    'flex flex-col items-center gap-2 md:gap-5',
                    isDragOver ? '!bg-neutral-4' : ''
                )}
                onDragEnter={handleDragEnter}
                onDragOver={preventDefault}
                onDragLeave={() => setIsDragOver(false)}
                onDragEnd={() => setIsDragOver(false)}
                onDrop={handleOnDrop}
            >
                <div className={isDragOver ? 'pointer-events-none' : ''}>
                    {error ? (
                        <span
                            className={classNames('mt-1 text-[0.875rem] leading-[20px] text-error')}
                        >
                            {error}
                        </span>
                    ) : value ? (
                        <span className="text-[0.875rem] leading-[20px]">{value.name}</span>
                    ) : (
                        <div className="text-neutral-3 text-center text-[0.875rem] leading-[20px]">
                            <span>{placeholder}</span> <span>({maxFileSize})</span>
                        </div>
                    )}
                </div>
                <Image src={uploadIcons} alt="upload icon" width={40} height={40} />
                <input
                    id={elementId}
                    className={classNames('hidden', error && '!border-b-error')}
                    type="file"
                    placeholder={placeholder}
                    onChange={onFileChange}
                    onBlur={onBlur}
                    disabled={disabled}
                    accept=".pdf"
                    maxLength={MAX_FILE_SIZE}
                />

                <label
                    htmlFor={elementId}
                    className="absolute left-0 top-0 h-full w-full cursor-pointer"
                ></label>
            </div>
        </div>
    );
}
