import React, { useContext, useState } from 'react';
import './Achievement.css';
import { ThemeContext } from '../../contexts/ThemeContext';
import { achievementData } from '../../data/achievementData';
import AchievementCard from './AchievementCard';

function Achievement() {
    const { theme } = useContext(ThemeContext);
    const [selectedImage, setSelectedImage] = useState(null); // For modal

    const handleCardClick = (image) => {
        setSelectedImage(image); // Open modal with this image
    };

    const closeModal = () => {
        setSelectedImage(null); // Close modal
    };

    return (
        <>
            {achievementData.achievements.length > 0 && (
                <div className="achievement" id="achievement" style={{ backgroundColor: theme.secondary }}>
                    <div className="achievement-body">
                        <h1 style={{ color: theme.primary }}>Achievements</h1>
                        <h4 style={{ color: theme.tertiary }}>{achievementData.bio}</h4>
                    </div>
                    <div className="achievement-cards">
                        {achievementData.achievements.map(achieve => (
                            <div key={achieve.id} onClick={() => handleCardClick(achieve.image)}>
                                <AchievementCard
                                    id={achieve.id}
                                    title={achieve.title}
                                    details={achieve.details}
                                    date={achieve.date}
                                    field={achieve.field}
                                    image={achieve.image}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Modal for full image */}
                    {selectedImage && (
                        <div className="modal" onClick={closeModal}>
                            <span className="close">&times;</span>
                            <img className="modal-content" src={selectedImage} alt="Achievement" />
                        </div>
                    )}
                </div>
            )}
        </>
    );
}

export default Achievement;
