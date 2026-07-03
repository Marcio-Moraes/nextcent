import Link from "next/link"

interface BotaoLinkProps {
  children: React.ReactNode;
  href?: string;
}

const BotaoLink = ({children, href = './'}: BotaoLinkProps) => {
    return(
        <Link href={href} className='bg-[#4CAF4F] hover:bg-[#388E3B] cursor-pointer h-9 rounded-md flex justify-center items-center text-white w-35 h-10'>
            {children}
        </Link>
    )
}

export default BotaoLink;