import React from 'react';
import formStyles from "../assets/form.module.css"

const ActivityTable = ({entries, onDelete}) => {
  return (
    <div className={ formStyles.font}>
        <div>
        {entries.map(({date, distance}, idx) => (
            <div className={ formStyles.dateOut} key={`${date}${idx}`}>
                <p>{ date }</p>
                <p>{ distance.toFixed(1) }</p>
                <button  onClick={() => onDelete(date)}>✘</button>
            </div>
            ))}
        </div>
    </div>
  );
};

export default ActivityTable;