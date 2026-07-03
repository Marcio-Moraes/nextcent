import React from 'react';
import logo from '@/app/assets/logo.png';
import Image from 'next/image';
import Link from 'next/link';
import BotaoLink from './botaoLink';

const Header = () => {
    return(
        <header className='bg-white w-full px-5'>
            <div className="h-15 flex justify-between items-center w-full container mx-auto">
                <div className="">
                    <Link href={'./'}>
                        <Image 
                            alt='Logo' 
                            src={logo} 
                            width={140}
                            height={24} 
                            className='w-[140px] h-[24px]' 
                        />
                    </Link>
                </div>
                <div className="flex gap-6">
                    <div className="flex items-center">
                        {/* menu */}
                    </div>
                    <div className="hidden md:block">
                        <BotaoLink>
                            Register
                        </BotaoLink>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;