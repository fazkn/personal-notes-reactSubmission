import React from "react";
import PropTypes from "prop-types";

function NoteSearchBar({ keyword, onKeywordChange }) {
    return (
        <input
          className="search-bar"
          type="text"
          placeholder="Cari berdasarkan judul..."
          value={keyword}
          onChange={(event) => onKeywordChange(event.target.value)} />
    )
}

NoteSearchBar.propTypes = {
    keyword: PropTypes.string.isRequired,
    onKeywordChange: PropTypes.func.isRequired,
}

export default NoteSearchBar;
