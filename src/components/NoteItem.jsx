import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import NoteItemContent from './NoteItemContent';
import NoteItemAction from './NoteItemAction';

function NoteItem({ id, title, body, createdAt, archived, onDelete,onArchive }) {
    return (
        <div className='note-item'>
            <NoteItemContent title={<Link to={`/note/${id}`} className="note-item__link">{title}</Link>}
            body={body} createdAt={createdAt} />
            <NoteItemAction id={id} archived={archived} onDelete={onDelete} onArchive={onArchive} />
        </div>
    );
}

NoteItem.propTypes = {
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    archived: PropTypes.bool.isRequired,
    onDelete: PropTypes.func.isRequired,
    onArchive: PropTypes.func.isRequired,
}

export default NoteItem;