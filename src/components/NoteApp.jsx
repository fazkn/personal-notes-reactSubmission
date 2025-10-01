import React from "react";
import { Routes, Route } from 'react-router-dom';
import NoteNavigation from './NoteNavigation';
import NoteHomePage from '../pages/NoteHomePage';
import NoteSearchPage from '../pages/NoteSearchPage';
import NoteArchivePage from '../pages/NoteArchivePage';
import NoteDetailPage from '../pages/NoteDetailPage';
import ErrorPage from '../pages/ErrorPage';
import { getInitialData } from "../utils/index";

class NoteApp extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            notes: getInitialData(),
        };

        this.onDeleteHandler = this.onDeleteHandler.bind(this);
        this.onArchiveHandler = this.onArchiveHandler.bind(this);
        this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    }

    onDeleteHandler(id) {
        this.setState((prevState) => ({
            notes: prevState.notes.filter((note) => note.id !== id),
        }));
    }

    onArchiveHandler(id) {
        this.setState((prevState) => ({
            notes: prevState.notes.map((note) => note.id === id ? {...note, archived: !note.archived } : note ),
        }));
    }

    onAddNoteHandler({ title, body }) {
        this.setState((prevState) => ({
            notes: [
                ...prevState.notes,
                { id: 'notes-' + +new Date(), title, body, createdAt: new Date().toISOString(), archived: false },
            ],
        }));
    }

    render() {
        return (
            <div className="note-app">
              <NoteNavigation />
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <NoteHomePage
                      notes={this.state.notes.filter((note) => !note.archived)}
                      onDelete={this.onDeleteHandler}
                      onArchive={this.onArchiveHandler}
                      onAddNote={this.onAddNoteHandler}
                    />}
                />
                <Route 
                  path="/search"
                  element={
                    <NoteSearchPage
                      notes={this.state.notes}
                      onDelete={this.onDeleteHandler}
                      onArchive={this.onArchiveHandler}
                    />} />
                <Route 
                  path="/note/:id" 
                  element={
                    <NoteDetailPage
                      notes={this.state.notes}
                      onDelete={this.onDeleteHandler}
                      onArchive={this.onArchiveHandler}
                    />} 
                />
                <Route 
                  path="/archive" 
                  element={
                    <NoteArchivePage
                      notes={this.state.notes.filter((note) => note.archived)}
                      onDelete={this.onDeleteHandler}
                      onArchive={this.onArchiveHandler}
                    />} />
                <Route path="*" element={<ErrorPage />} />
              </Routes>
            </div>
        );
    }
}

export default NoteApp;