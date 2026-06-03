"use client"
import React from 'react'
import { useSidebar } from '../ui/sidebar'
import { CgProfile } from "react-icons/cg";
import { GiHamburgerMenu } from "react-icons/gi";

const SmallBar = React.memo(() => {
    const { toggleSidebar } = useSidebar();

    return (
        <div className='w-10 h-screen !sticky top-0 left-0 flex-col hidden md:flex items-center bg-[var(--bg-secondary)] border-r border-[var(--border-light)]'>
            <button className='my-5' onClick={toggleSidebar} aria-label="Toggle Sidebar">
                <GiHamburgerMenu className='text-[var(--text-main)] hover:text-[var(--text-hover)] w-6 h-6 transition-colors' />
            </button>

            <div className='absolute bottom-0 left-[50%] translate-x-[-50%] h-12 flex items-center justify-center '>
                <CgProfile className='text-[var(--text-main)] hover:text-[var(--text-hover)] w-6 h-6 hover:scale-[1.3] transition-all duration-300 ease-in-out' />
            </div>
        </div>
    );
});

SmallBar.displayName = 'SmallBar';

export default SmallBar;
