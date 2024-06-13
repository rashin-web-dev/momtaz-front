import React, { useState } from "react";
import { Icon } from 'react-icons-kit';
import {eyeDisabled} from 'react-icons-kit/ionicons/eyeDisabled'
import { eye } from 'react-icons-kit/ionicons/eye';

export const PasswordInput = ({ id, name, value, onChange, onBlur, placeholder }) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword((prevState) => !prevState);
    };

    const icon = showPassword ? eye : eyeDisabled;

    return (
        <div className="relative">
            <input
                autoComplete="off"
                id={id}
                name={name}
                type={showPassword ? 'text' : 'password'}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                className={`pr-5 text-right   rounded-md   h-10 w-full border-b-2 border-gray-300 text-gray-900 focus:outline-none focus:border-y-[#a177a0] focus:shadow-md `}

                placeholder={placeholder}
            />
            <span
                className="flex justify-around items-center absolute left-3 z-10 top-[0.4rem] "
                onClick={togglePasswordVisibility}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
                <Icon className="relative left-2 text-grey" icon={icon} size={20} />
            </span>
        </div>
    );
};