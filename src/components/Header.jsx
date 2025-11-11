import Image from "next/image";

export default function Header() {
    return(
        <>
        <div className="max-w-[1440px] mx-auto w-full bg-shade-white">
            <div className="flex gap-4 py-3">
                <Image src="/images/logo.png" alt="logo" height={140} width={140} />
                <div>
                    
                </div>

            </div>

        </div>
        </>
    );
}