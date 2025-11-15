import Image from 'next/image';

export default function Header() {
  return (
    <div className="bg-white border-b md:border-b-[3px] md:border-b-[#DA291C]">
      <div className="h-[47px] md:h-[95px] flex items-center justify-center md:justify-start inner-container">
        <Image src="https://i.imgur.com/1Kql9EF.png" width={200} height={46} alt="logo" className='w-[122px] md:w-[200px] h-[28px] md:h-[46px]' />
      </div>
    </div>
  );
}
