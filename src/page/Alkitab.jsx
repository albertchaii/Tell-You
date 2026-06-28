import React, { useState, useEffect, useCallback, useRef } from 'react';
import { bibleBooks } from '../utils/bibleBooks';
import './Alkitab.css';

const OLD_TESTAMENT = bibleBooks.slice(0, 39);
const NEW_TESTAMENT = bibleBooks.slice(39);

const Alkitab = () => {
  const [selectedBook, setSelectedBook] = useState(bibleBooks[0].name);
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [passageData, setPassageData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const readerRef = useRef(null);

  const currentBookObj = bibleBooks.find((b) => b.name === selectedBook);
  const maxChapters = currentBookObj ? currentBookObj.chapters : 1;
  const bookIndex = bibleBooks.findIndex((b) => b.name === selectedBook);
  const isOldTestament = bookIndex < 39;

  const fetchPassage = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const book = encodeURIComponent(selectedBook);
      const response = await fetch(`/api/bible/passage/${book}/${selectedChapter}`);
      if (!response.ok) {
        throw new Error('Gagal mengambil data Alkitab.');
      }
      const json = await response.json();
      if (json?.data) {
        setPassageData(json.data);
      } else {
        throw new Error('Format data tidak sesuai.');
      }
    } catch (err) {
      setPassageData(null);
      setError(err.message || 'Terjadi kesalahan jaringan.');
    } finally {
      setLoading(false);
    }
  }, [selectedBook, selectedChapter]);

  useEffect(() => {
    fetchPassage();
  }, [fetchPassage]);

  useEffect(() => {
    readerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [selectedBook, selectedChapter]);

  const handleBookChange = (e) => {
    setSelectedBook(e.target.value);
    setSelectedChapter(1);
  };

  const handleChapterChange = (e) => {
    setSelectedChapter(Number(e.target.value));
  };

  const handlePrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter((prev) => prev - 1);
    } else if (bookIndex > 0) {
      const prevBook = bibleBooks[bookIndex - 1];
      setSelectedBook(prevBook.name);
      setSelectedChapter(prevBook.chapters);
    }
  };

  const handleNextChapter = () => {
    if (selectedChapter < maxChapters) {
      setSelectedChapter((prev) => prev + 1);
    } else if (bookIndex < bibleBooks.length - 1) {
      const nextBook = bibleBooks[bookIndex + 1];
      setSelectedBook(nextBook.name);
      setSelectedChapter(1);
    }
  };

  const isFirstChapter = bookIndex === 0 && selectedChapter === 1;
  const isLastChapter =
    bookIndex === bibleBooks.length - 1 &&
    selectedChapter === bibleBooks[bibleBooks.length - 1].chapters;

  return (
    <div className="alkitab-page animate-fade-in">
      <div className="alkitab-bg-pattern" aria-hidden="true" />

      <div className="alkitab-container">
        <section className="alkitab-top">
          <header className="alkitab-header">
            <div className="alkitab-header__icon" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 6C8 4.9 8.9 4 10 4H22V44H10C8.9 44 8 43.1 8 42V6Z" stroke="currentColor" strokeWidth="2" />
                <path d="M26 4H38C39.1 4 40 4.9 40 6V42C40 43.1 39.1 44 38 44H26V4Z" stroke="currentColor" strokeWidth="2" />
                <path d="M22 4H26V44H22V4Z" fill="currentColor" opacity="0.3" />
                <path d="M14 14H18M14 20H18M30 14H34M30 20H34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <p className="alkitab-header__eyebrow">Baca Firman Tuhan</p>
            <h1 className="alkitab-title">Alkitab Online</h1>
            <div className="alkitab-header__divider">
              <span />
              <span className="alkitab-header__cross">✝</span>
              <span />
            </div>
            <p className="alkitab-subtitle">
              &ldquo;Firman-Mu itu pelita bagi kakiku dan terang bagi jalan-jalanku.&rdquo;
              <cite> — Mazmur 119:105</cite>
            </p>
          </header>

          <div className="alkitab-toolbar">
            <div className="alkitab-toolbar__inner">
              <div className="alkitab-controls">
                <div className="control-group">
                  <label htmlFor="book-select">Kitab</label>
                  <div className="select-wrapper">
                    <select
                      id="book-select"
                      value={selectedBook}
                      onChange={handleBookChange}
                      className="alkitab-select"
                    >
                      <optgroup label="Perjanjian Lama">
                        {OLD_TESTAMENT.map((book) => (
                          <option key={book.name} value={book.name}>
                            {book.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Perjanjian Baru">
                        {NEW_TESTAMENT.map((book) => (
                          <option key={book.name} value={book.name}>
                            {book.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                <div className="control-group control-group--chapter">
                  <label htmlFor="chapter-select">Pasal</label>
                  <div className="select-wrapper">
                    <select
                      id="chapter-select"
                      value={selectedChapter}
                      onChange={handleChapterChange}
                      className="alkitab-select alkitab-select--chapter"
                    >
                      {Array.from({ length: maxChapters }, (_, i) => i + 1).map((chap) => (
                        <option key={chap} value={chap}>
                          Pasal {chap}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="alkitab-meta">
                <span className={`alkitab-badge ${isOldTestament ? 'alkitab-badge--ot' : 'alkitab-badge--nt'}`}>
                  {isOldTestament ? 'Perjanjian Lama' : 'Perjanjian Baru'}
                </span>
                <span className="alkitab-meta__chapter">
                  {selectedChapter} / {maxChapters}
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="alkitab-reader" ref={readerRef}>
          <div className="alkitab-reader__card">
            {loading ? (
              <div className="alkitab-loading">
                <div className="alkitab-loading__icon">
                  <div className="spinner" />
                </div>
                <p>Memuat ayat...</p>
                <div className="alkitab-skeleton">
                  <div className="alkitab-skeleton__line alkitab-skeleton__line--short" />
                  <div className="alkitab-skeleton__line" />
                  <div className="alkitab-skeleton__line" />
                  <div className="alkitab-skeleton__line alkitab-skeleton__line--medium" />
                </div>
              </div>
            ) : error ? (
              <div className="alkitab-error">
                <div className="alkitab-error__icon" aria-hidden="true">!</div>
                <h3>Tidak dapat memuat ayat</h3>
                <p>{error}</p>
                <button onClick={fetchPassage} className="btn-retry">
                  Coba Lagi
                </button>
              </div>
            ) : passageData ? (
              <div className="alkitab-verses">
                <div className="chapter-header">
                  <span className="chapter-header__label">Sedang dibaca</span>
                  <h2 className="chapter-heading">
                    {passageData.book.name}
                    <span className="chapter-heading__num">{passageData.book.chapter}</span>
                  </h2>
                </div>

                <div className="alkitab-verses__body">
                  {passageData.verses.map((v, index) => {
                    if (v.type === 'title') {
                      return (
                        <h3 key={index} className="verse-title">
                          {v.content}
                        </h3>
                      );
                    }
                    return (
                      <p key={index} className="verse-text">
                        <sup className="verse-number">{v.verse}</sup>
                        {v.content}
                      </p>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {!loading && !error && (
              <nav className="alkitab-pagination" aria-label="Navigasi pasal">
                <button
                  onClick={handlePrevChapter}
                  className="btn-nav btn-nav--prev"
                  disabled={isFirstChapter}
                >
                  <span className="btn-nav__arrow">&larr;</span>
                  <span className="btn-nav__text">Sebelumnya</span>
                </button>

                <span className="alkitab-pagination__current">
                  {selectedBook} {selectedChapter}
                </span>

                <button
                  onClick={handleNextChapter}
                  className="btn-nav btn-nav--next"
                  disabled={isLastChapter}
                >
                  <span className="btn-nav__text">Selanjutnya</span>
                  <span className="btn-nav__arrow">&rarr;</span>
                </button>
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alkitab;
