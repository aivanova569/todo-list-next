import React from "react";
import { BsCheck } from "react-icons/bs";

type SharedCheckboxProps = {
    checked: boolean;
    name: string;
    id: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const SharedCheckbox = ({checked, name, id, onChange}: SharedCheckboxProps) => {
    return (
        <div className="flex items-center">
        <input
            className="peer relative appearance-none shrink-0 w-4 h-4 border-2 border-purple-400 rounded cursor-pointer mt-1
                focus:outline-none focus:ring-offset-0 focus:ring-1 focus:ring-purple-800
                checked:bg-purple-700 checked:border-0"
            type="checkbox"
            checked={checked}
            id={id}
            name={name}
            onChange={onChange}
        />
            <div className="absolute w-4 h-4 pointer-events-none hidden peer-checked:block mt-1">
                <BsCheck />
            </div>
        </div>
    );
};

export default SharedCheckbox;
