import React from 'react';
import subtitleIcon from './../../assets/subtitle-icon.svg'

const SectionHeader = ({ sectionHeaderData }) => {
    const { title, headingPart1, headingPart2, button, description } = sectionHeaderData;

    return (
        <div>
            <div className={`flex items-center gap-3 ${button[0] ? "justify-start" : "justify-center"}`}>
                <img src={subtitleIcon} alt="" />
                <p className='font-semibold text-[#f8721f]'>{title}</p>
            </div>
            <div className={`flex items-center mt-6 mb-6 ${button[0] ? "justify-between" : "justify-center"}`}>
                <h2 className='font-fredoka font-semibold sm:font-bold lg:font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-6xl'>{headingPart1}<br />{
                    headingPart2 ? headingPart2 : ""
                }</h2>

                {
                    button[0] && (
                        <button className='btn rounded-full px-8 py-7 text-base bg-transparent border-2'>{button[1]}</button>
                    )
                }
            </div>
            <div className={`mb-12 text-base text-black/50 ${button[0] ? "text-left" : "text-center"}`}>
                {
                    description[0] && (
                        <p>{description[1]}</p>
                    )
                }
            </div>
        </div>
    );
};

export default SectionHeader;