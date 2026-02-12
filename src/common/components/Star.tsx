import React, { useEffect, useState } from 'react';

export type starType = "waiting" | "burning" | "over";
export type starColorType = "#FFBB00" | "#FF4E4E" | "#FFFFFF";

interface StarProps {
        time: number;
}
interface starState {
    state: starType;
    color: starColorType
}
const Star = ({time}: StarProps) => {
    const [state, setState] = useState<starState>({ state: "waiting", color: "#FFBB00" })


    function getState(time: number) {
        if (time === 0) setState({ color: "#FFFFFF", state: "over" });
        else if (time <= 180) setState({ color: "#FF4E4E", state: "burning" });
        else setState({ color: "#FFBB00", state: "waiting" });
    }

    useEffect(() => {
        getState(time)
    }, [time])

    return (
        <svg className='animate-pulse' width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M4.99781 0.463683C5.22659 -0.154582 6.10105 -0.15458 6.32983 0.463685L7.44113 3.46694C7.51306 3.66132 7.66632 3.81458 7.8607 3.8865L10.864 4.99781C11.4822 5.22659 11.4822 6.10105 10.864 6.32983L7.8607 7.44113C7.66632 7.51306 7.51306 7.66632 7.44113 7.8607L6.32983 10.864C6.10105 11.4822 5.22659 11.4822 4.99781 10.864L3.8865 7.8607C3.81458 7.66632 3.66132 7.51306 3.46694 7.44113L0.463683 6.32983C-0.154582 6.10105 -0.15458 5.22659 0.463685 4.99781L3.46694 3.8865C3.66132 3.81458 3.81458 3.66132 3.8865 3.46694L4.99781 0.463683Z"
                fill={state.color}
            />
        </svg>
    );
};

export default Star;