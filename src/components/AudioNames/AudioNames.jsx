import React, { useState } from 'react';

const AudioNames = () => {

    const data = {
        Emotional: {
            Self: [
                "ADHA",
                "Breakthrough",
                "Calm",
                "Cleanse",
                "Confidence",
                "Connect",
                "Create",
                "Discover",
                "Focus",
                "Freedom",
                "Grounding",
                "Guided Imagery",
                "Harmony",
                "Hope",
                "I am enough",
                "Inner Child1",
                "Inner Child2",
                "Inner Child3",
                "Inner Peace",
                "Inner Power",
                "Kleptomania",
                "Live Life",
                "Manifestation",
                "Motivation",
                "Past Life1",
                "Past Life2",
                "Past Life3",
                "Peace",
                "Power Within",
                "Purpose",
                "Safe and Secure",
                "Self-awareness",
                "Self-esteem1",
                "Self-esteem2",
                "Self-image",
                "Self-realization",
                "Self-sabotage",
                "Self-talk",
                "Success",
                "Trust yourself",
                "Vulnerability",
                "Winner",
            ],
            Ego: [
                "Attract Wealth",
                "Be Present",
                "Calm",
                "Choices",
                "Empowerment",
                "Flow State",
                "Follow Through",
                "Freedom",
                "Freeze your fear",
                "Getting Organized",
                "Guided Imagery",
                "Hoarding",
                "Let Go",
                "Losing Control",
                "Manifestation",
                "Meditation",
                "Mindfulness",
                "Mistakes",
                "Money",
                "Negativity",
                "Optimism",
                "Positive Change",
                "Remember",
                "Self-Protection",
                "Shame and Guilt",
                "Stress",
                "Stuck",
            ]
        },
        Physical: {
            Body: [
                "Anxiety",
                "Bedtime Story",
                "Body Cleanse",
                "Chronic Pain",
                "Deep Comfort",
                "Eating Habits",
                "Energy Protection",
                "Fatigue",
                "Fear of Flying",
                "Food Cravings",
                "Grounding",
                "Guilt",
                "Guided Imagery",
                "Headache",
                "Hypnosis Session",
                "Jaw Tension TMJ",
                "Lack of Energy",
                "Nap",
                "Nervous System",
                "Non-Smoker",
                "Pain",
                "Panic Attack",
                "Relax",
                "Relaxation",
                "Relaxed Body",
                "Release Tension",
                "Sensations Awaken",
                "Sleep",
                "Sleep Story",
                "Smoking Cessation",
                "Sports",
                "Thrive",
                "Transformation",
                "Weight Loss",
            ],
            Mind: [
                "Anxious Mind",
                "Attract Love",
                "Blueprint",
                "Calm Mind",
                "Clarity",
                "Clear Mind",
                "Detox",
                "Dream Therapy",
                "Embrace Life",
                "Fear of Rejection",
                "Fears and Phobias",
                "Focus",
                "Grief",
                "Guided Imagery",
                "Imagination",
                "Life Purpose",
                "Loneliness",
                "Mindfulness",
                "Mindset",
                "Overthinking",
                "Overwhelming",
                "Positivity",
                "Power of Choice",
                "Procrastination",
                "PTSD",
                "Sadness",
                "Self-Hypnosis",
                "Serenity",
                "Social Anxiety",
                "Spiritual Hypnosis",
                "Stay Positive",
                "Stress",
                "Subconscious Power",
                "Superpower",
                "The Journey",
                "Trust"
            ]
        }
    };

    return (
        <div className="p-4 xl:p-6">
            <h1 className='text-[22px] md:text-4xl font-bold text-white text-center mb-6'>(+200 Audios, +4000 Hours)</h1>
            <h1 className='text-base font-bold text-white text-center mb-6'>Your Ultimate Self-Hypnosis Library</h1>
            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {Object.entries(data).map(([mainCategory, subCategories]) => (
                    <div key={mainCategory} className="space-y-8">
                        {/* Main Category Header */}
                        <div className={`text-center p-4 rounded-lg ${mainCategory === 'Emotional' ? 'bg-white/10 p-6 rounded-lg border border-white/20' : 'bg-white/10 p-6 rounded-lg border border-white/20'
                            }`}>
                            <h2 className={`text-2xl font-bold ${mainCategory === 'Emotional' ? 'text-indigo-800' : 'text-emerald-800'
                                }`}>
                                {mainCategory}
                            </h2>
                        </div>

                        {/* Sub Categories */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
                            {Object.entries(subCategories).map(([subCategory, items]) => (
                                <div key={subCategory} className="space-y-4">
                                    {/* Sub Category Header */}
                                    <div className={`p-3 rounded-lg ${mainCategory === 'Emotional'
                                        ? subCategory === 'Self' ? 'bg-white/10 rounded-lg border border-white/20' : 'bg-white/10 rounded-lg border border-white/20'
                                        : subCategory === 'Body' ? 'bg-white/10 rounded-lg border border-white/20' : 'bg-white/10 rounded-lg border border-white/20'
                                        }`}>
                                        <h3 className={`text-xl font-semibold text-center ${mainCategory === 'Emotional'
                                            ? subCategory === 'Self' ? 'text-purple-800' : 'text-pink-800'
                                            : subCategory === 'Body' ? 'text-teal-800' : 'text-cyan-800'
                                            }`}>
                                            {subCategory}
                                        </h3>
                                    </div>

                                    {/* Items List */}
                                    <div className="bg-white/10 shadow-sm h-96 overflow-auto custom-scroll p-2 rounded-lg">
                                        <div className="">
                                            {items
                                                .map((item, index) => (
                                                    <div
                                                        key={index}
                                                        className={`p-3 hover:bg-white/20 rounded-lg transition-colors duration-200 cursor-pointer ${mainCategory === 'Emotional'
                                                            ? subCategory === 'Self' ? 'text-purple-700' : 'text-pink-700'
                                                            : subCategory === 'Body' ? 'text-teal-700' : 'text-cyan-700'
                                                            }`}
                                                    >
                                                       • {item}
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AudioNames;