import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ title, description, icon: Icon, onClick, to, accent = false }) => {
  const cardClass = `card ${accent ? 'accent' : ''}`;
  
  const content = (
    <>
      {Icon && <Icon className="card-icon" />}
      <h3 className="card-title">{title}</h3>
      {description && <p className="card-description">{description}</p>}
    </>
  );
  
  if (to) {
    return (
      <Link to={to} className={cardClass}>
        {content}
      </Link>
    );
  }
  
  return (
    <div className={cardClass} onClick={onClick}>
      {content}
    </div>
  );
};

export default Card;