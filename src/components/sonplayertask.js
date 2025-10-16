import React, { createContext, useState, useContext } from 'react';
import {
  BarSongTitle,
  BottomBar,
  Button,
  PlayList,
  Song,
  SongTitle,
} from './styles.js';
import { songList } from './constants.js';

const buttonLabels = ['Not replaying', 'Replaying all', 'Replaying one'];

const SongPlayerContext = createContext();

const PlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = React.useState(null);
  const [currentPlayModeIndex, setCurrentPlayModeIndex] = React.useState(0)

  const updateCurrentSong = (currentSong) => {
    console.log(currentSong)
    setCurrentSong(currentSong);
  }

  const updateCurrentPlayModeIndex = () => {
    if(currentPlayModeIndex >= 0 && currentPlayModeIndex < buttonLabels.length -1){
      setCurrentPlayModeIndex(oldIndex => oldIndex+=1);
      return;
    }
    
    setCurrentPlayModeIndex(0);
  }

  return (
    <SongPlayerContext.Provider value={{currentSong, updateCurrentSong, currentPlayModeIndex, updateCurrentPlayModeIndex}}>
        {children}
    </SongPlayerContext.Provider>
  )
};

const usePlayerContext = () => {
  const currentContext = useContext(SongPlayerContext);

  if(!currentContext){
    throw new Error('usePlayerContext must be used within a PlayerProvider');
  }

  return currentContext;
};

const ControlBar = () => {
  const { currentSong, currentPlayModeIndex, updateCurrentPlayModeIndex } = usePlayerContext();

  return (
    <BottomBar>
      <BarSongTitle data-testid="barTitle">{currentSong?.title}</BarSongTitle>
      <div>
        <Button data-testid="previousButton">Previous</Button>
        <Button data-testid="nextButton">Next</Button>
        <Button data-testid="currentModeButton" onClick={updateCurrentPlayModeIndex}>{buttonLabels[currentPlayModeIndex]}</Button>
      </div>
    </BottomBar>
  );
};

const Songs = () => {

  const { updateCurrentSong, currentSong } = usePlayerContext();

  return (
    <PlayList>
      {songList.map(({ title, author, id }) => (
        <Song key={id} onClick={()=> updateCurrentSong({ title, author, id })}>
          <SongTitle data-testid={id} active={currentSong?.id === id}>
            {title}
          </SongTitle>
          <p>{author}</p>
        </Song>
      ))}
    </PlayList>
  );
};

export { PlayerProvider, Songs, ControlBar };
