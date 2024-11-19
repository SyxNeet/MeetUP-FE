import { forwardRef, useImperativeHandle, useState } from 'react';

import { getTrackBackground, Range } from '@/plugins/range-slider';

export interface IInputRangeProps {
    max: number;
    min: number;
    values: [number, number];
    onValueChange?: (values: [number, number]) => void;
    step?: number;
    formatMinMax?: (label: string) => string;
}
export interface IInputRangeRef {
    getRange: () => [number, number];
}

const InputRange = forwardRef<IInputRangeRef, IInputRangeProps>((props, ref) => {
    const { min, max, values, step = 1, formatMinMax } = props;
    const [range, setRange] = useState<[number, number]>(values);

    useImperativeHandle(
        ref,
        () => ({
            getRange: () => range,
        }),
        [range]
    );

    return (
        <div>
            <Range
                step={step}
                min={min}
                max={max}
                values={range}
                onChange={([min, max]) => {
                    setRange([min, max]);
                }}
                renderTrack={({ props, children }) => (
                    <div
                        onMouseDown={props.onMouseDown}
                        onTouchStart={props.onTouchStart}
                        style={{
                            ...props.style,
                        }}
                        className="row w-full"
                    >
                        <div
                            ref={props.ref}
                            style={{
                                height: '2px',
                                width: '100%',
                                background: getTrackBackground({
                                    values: [range[0], range[1]],
                                    colors: ['#ECECEC', '#3BBCB7', '#ECECEC'],
                                    min: min,
                                    max: max,
                                }),
                                alignSelf: 'center',
                            }}
                        >
                            {children}
                        </div>
                    </div>
                )}
                renderThumb={({ props }) => (
                    <div
                        {...props}
                        className="h-[11px] w-[11px] rounded-full bg-primary-blue-500"
                        style={props.style}
                    />
                )}
            />
            <div className="mt-1 text-greyScale-80 flex-center-between text-sub2-semibold">
                <div>{formatMinMax?.(`${min}`) || min}</div>
                <div>{formatMinMax?.(`${max}`) || max}</div>
            </div>
        </div>
    );
});
InputRange.displayName = 'InputRange';
export default InputRange;
