import React from 'react';
import PropTypes from 'prop-types';
import { useParams } from 'react-router-dom';
import NoteDetails from '../components/NoteDetails';
import ErrorPage from './ErrorPage';

function NoteDetailPage({ notes }) {
    const { id } = useParams();
    const note = notes.find((n) => n.id.toString() === id);

    if (!note) {
        return <ErrorPage message="Catatan nggak ketemu!" />;
    }

    return (
        <section>
            <NoteDetails title={note.title} body={note.body} createdAt={note.createdAt} />
        </section>
    );
}

NoteDetailPage.propTypes = {
    notes: PropTypes.arrayOf(PropTypes.object).isRequired,
};

export default NoteDetailPage;