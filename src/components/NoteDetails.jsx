import React from "react";
import PropTypes from "prop-types";
import parser from 'html-react-parser';
import { showFormattedDate } from "../utils";

function NoteDetails({ title, body, createdAt }) {
    return (
        <div className="note-detail">
            <h2 className="note-detail__title">{title}</h2>
            <p className="note-detail__date">{showFormattedDate(createdAt)}</p>
            <div className="note-detail__body">{parser(body)}</div>
        </div>
    );
}

NoteDetails.propTypes = {
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
}

export default NoteDetails;