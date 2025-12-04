import React, { useContext } from 'react';
import { styled } from '@mui/material/styles';
import { Fade } from 'react-awesome-reveal';
import { ThemeContext } from '../../contexts/ThemeContext';
import { AiOutlineFolder } from "react-icons/ai";
import './Achievement.css';

// ✅ Define styled component
const StyledAchieveCard = styled('div')(({ customHoverColor }) => ({
  '&:hover': {
    backgroundColor: customHoverColor,
    transition: 'background-color 0.3s ease',
  },
}));

function AchievementCard({ id, title, details, date, field, image }) {
  const { theme } = useContext(ThemeContext);

  return (
    <Fade bottom>
      <StyledAchieveCard
        key={id}
        className="achievement-card"
        style={{ backgroundColor: theme.primary30 }}
        customHoverColor={theme.primary50}
      >
        <div className="achievecard-content">
          <div className="achievecard-details1">
            <h2 style={{ color: theme.tertiary }}>{title}</h2>
            <p style={{ color: theme.tertiary80 }}>{details}</p>
          </div>

          {/* ✅ Corrected alignment block */}
          <div className="achievecard-details2">
            <div className="achievecard-field">
              <span className="date-text" style={{ color: theme.primary }}>
                {date}
              </span>
            </div>
            <div className="achievecard-field">
              <AiOutlineFolder />
              <span className="field-text" style={{ color: theme.primary }}>
                {field}
              </span>
            </div>
          </div>
        </div>

        <div className="achievecard-imgcontainer">
          <img src={image} alt={title} />
        </div>
      </StyledAchieveCard>
    </Fade>
  );
}

export default AchievementCard;
