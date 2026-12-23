import React, { createContext, useContext, useState, useEffect } from "react";
import { matchesData as initialMatchesData } from "../data/matches/matchesData";
import { teamsData as initialTeamsData } from "../data/matches/teamsData";
import { players as initialPlayersData } from "../data/matches/players";
import { news as initialNewsData } from "../data/news/news";
import { gallery as initialGalleryData, videos as initialVideosData } from "../data/gallery";
import { streamsData as initialStreamsData } from "../data/streams";
import {
  champions as initialChampionsData,
  bestPlayers as initialBestPlayersData,
  goldenBoots as initialGoldenBootsData,
  bestGoalkeepers as initialBestGoalkeepersData,
  hallOfFame as initialHallOfFameData
} from "../data/honor";

const TournamentContext = createContext();

export const TournamentProvider = ({ children }) => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("admin_authenticated") === "true";
  });

  // Matches State
  const [matches, setMatches] = useState(() => {
    const saved = localStorage.getItem("tournament_matches");
    return saved ? JSON.parse(saved) : initialMatchesData;
  });

  // Teams State
  const [teams, setTeams] = useState(() => {
    const saved = localStorage.getItem("tournament_teams");
    return saved ? JSON.parse(saved) : initialTeamsData;
  });

  // Players State
  const [playersList, setPlayersList] = useState(() => {
    const saved = localStorage.getItem("tournament_players");
    return saved ? JSON.parse(saved) : initialPlayersData;
  });

  // News State
  const [newsList, setNewsList] = useState(() => {
    const saved = localStorage.getItem("tournament_news");
    return saved ? JSON.parse(saved) : initialNewsData;
  });

  // Gallery State
  const [galleryList, setGalleryList] = useState(() => {
    const saved = localStorage.getItem("tournament_gallery");
    return saved ? JSON.parse(saved) : initialGalleryData;
  });

  // Videos State
  const [videosList, setVideosList] = useState(() => {
    const saved = localStorage.getItem("tournament_videos");
    return saved ? JSON.parse(saved) : initialVideosData;
  });

  // Live Streams & Replays State
  const [streams, setStreams] = useState(() => {
    const saved = localStorage.getItem("tournament_streams_v4");
    return saved ? JSON.parse(saved) : initialStreamsData;
  });

  // Champions State
  const [championsList, setChampionsList] = useState(() => {
    const saved = localStorage.getItem("tournament_champions");
    return saved ? JSON.parse(saved) : initialChampionsData;
  });

  // Best Players State
  const [bestPlayersList, setBestPlayersList] = useState(() => {
    const saved = localStorage.getItem("tournament_best_players");
    return saved ? JSON.parse(saved) : initialBestPlayersData;
  });

  // Golden Boots State
  const [goldenBootsList, setGoldenBootsList] = useState(() => {
    const saved = localStorage.getItem("tournament_golden_boots");
    return saved ? JSON.parse(saved) : initialGoldenBootsData;
  });

  // Best Goalkeepers State
  const [bestGoalkeepersList, setBestGoalkeepersList] = useState(() => {
    const saved = localStorage.getItem("tournament_best_goalkeepers");
    return saved ? JSON.parse(saved) : initialBestGoalkeepersData;
  });

  // Save to localStorage when states update
  useEffect(() => {
    localStorage.setItem("admin_authenticated", isAuthenticated ? "true" : "false");
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem("tournament_matches", JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem("tournament_teams", JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem("tournament_players", JSON.stringify(playersList));
  }, [playersList]);

  useEffect(() => {
    localStorage.setItem("tournament_news", JSON.stringify(newsList));
  }, [newsList]);

  useEffect(() => {
    localStorage.setItem("tournament_gallery", JSON.stringify(galleryList));
  }, [galleryList]);

  useEffect(() => {
    localStorage.setItem("tournament_videos", JSON.stringify(videosList));
  }, [videosList]);

  useEffect(() => {
    localStorage.setItem("tournament_streams_v4", JSON.stringify(streams));
  }, [streams]);

  useEffect(() => {
    localStorage.setItem("tournament_champions", JSON.stringify(championsList));
  }, [championsList]);

  useEffect(() => {
    localStorage.setItem("tournament_best_players", JSON.stringify(bestPlayersList));
  }, [bestPlayersList]);

  useEffect(() => {
    localStorage.setItem("tournament_golden_boots", JSON.stringify(goldenBootsList));
  }, [goldenBootsList]);

  useEffect(() => {
    localStorage.setItem("tournament_best_goalkeepers", JSON.stringify(bestGoalkeepersList));
  }, [bestGoalkeepersList]);

  // Auth Methods
  const login = (email, password) => {
    if (email === "admin@tournament.com" && password === "admin123") {
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, message: "Invalid email or password. Use admin@tournament.com / admin123" };
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  // MATCHES CRUD
  const updateMatchResult = (matchId, updatedData) => {
    setMatches(prevMatches =>
      prevMatches.map(m => (m.id === matchId ? { ...m, ...updatedData } : m))
    );
  };

  const addMatch = (newMatch) => {
    setMatches(prev => [...prev, { ...newMatch, id: Date.now() }]);
  };

  const deleteMatch = (matchId) => {
    setMatches(prev => prev.filter(m => m.id !== matchId));
  };

  // TEAMS CRUD
  const addTeam = (newTeam) => {
    const teamObj = {
      id: Date.now(),
      logo: "/images/logo/placeholder-logo.jpg",
      founded: 2026,
      colors: ["Yellow", "Black"],
      statistics: { matches: 0, wins: 0, draws: 0, losses: 0, goalsScored: 0, goalsConceded: 0, points: 0 },
      form: ["-"],
      recentMatches: [],
      ...newTeam,
    };
    setTeams(prev => [...prev, teamObj]);
  };

  const updateTeam = (teamId, updatedData) => {
    setTeams(prev => prev.map(t => (t.id === teamId ? { ...t, ...updatedData } : t)));
  };

  const deleteTeam = (teamId) => {
    setTeams(prev => prev.filter(t => t.id !== teamId));
  };

  // PLAYERS CRUD
  const addPlayer = (newPlayer) => {
    const playerObj = {
      id: Date.now(),
      photo: "/images/logo/placeholder-player.jpg",
      age: 22,
      nationality: "Kenya",
      biography: "Tournament player",
      statistics: { appearances: 0, goals: 0, assists: 0, yellowCards: 0, redCards: 0, minutesPlayed: 0, rating: "-" },
      achievements: [],
      ...newPlayer
    };
    setPlayersList(prev => [...prev, playerObj]);
  };

  const updatePlayer = (playerId, updatedData) => {
    setPlayersList(prev => prev.map(p => (p.id === playerId ? { ...p, ...updatedData } : p)));
  };

  const deletePlayer = (playerId) => {
    setPlayersList(prev => prev.filter(p => p.id !== playerId));
  };

  // NEWS CRUD
  const addNews = (newsArticle) => {
    const articleObj = {
      id: Date.now(),
      slug: newsArticle.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      image: "/images/logo/placeholder-logo.jpg",
      author: "Admin Editor",
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      featured: false,
      home: true,
      published: true,
      ...newsArticle
    };
    setNewsList(prev => [articleObj, ...prev]);
  };

  const updateNews = (newsId, updatedData) => {
    setNewsList(prev => prev.map(n => (n.id === newsId ? { ...n, ...updatedData } : n)));
  };

  const deleteNews = (newsId) => {
    setNewsList(prev => prev.filter(n => n.id !== newsId));
  };

  // GALLERY CRUD
  const addGalleryItem = (item) => {
    setGalleryList(prev => [{ id: Date.now(), ...item }, ...prev]);
  };

  const deleteGalleryItem = (itemId) => {
    setGalleryList(prev => prev.filter(g => g.id !== itemId));
  };

  const addVideoItem = (video) => {
    setVideosList(prev => [{ id: Date.now(), ...video }, ...prev]);
  };

  const deleteVideoItem = (videoId) => {
    setVideosList(prev => prev.filter(v => v.id !== videoId));
  };

  // LIVE STREAMS & REPLAYS CRUD
  const addStream = (newStream) => {
    const streamObj = {
      id: Date.now(),
      type: "Match",
      platform: "youtube",
      status: "Scheduled",
      streamUrl: "",
      replayUrl: "",
      thumbnail: "/images/heroes/matches.jpg",
      date: new Date().toISOString().split("T")[0],
      time: "3:00 PM",
      duration: "TBA",
      venue: "Ukunda Grounds",
      matchId: null,
      featured: false,
      host: "Rashid Abdallah Supacup TV",
      ...newStream,
    };
    setStreams(prev => [streamObj, ...prev]);
    return streamObj;
  };

  const updateStream = (streamId, updatedData) => {
    setStreams(prev =>
      prev.map(s => (s.id === streamId ? { ...s, ...updatedData } : s))
    );
  };

  const deleteStream = (streamId) => {
    setStreams(prev => prev.filter(s => s.id !== streamId));
  };

  const goLiveStream = (streamId) => {
    setStreams(prev =>
      prev.map(s =>
        s.id === streamId ? { ...s, status: "Live", duration: "LIVE" } : s
      )
    );
  };

  const endStreamAndSaveReplay = (streamId, replayUrl, options = {}) => {
    const { saveToGallery = true, duration = "Full Replay" } = options;
    let endedStream = null;

    setStreams(prev =>
      prev.map(s => {
        if (s.id !== streamId) return s;
        const finalReplayUrl = (replayUrl || s.replayUrl || s.streamUrl || "").trim();
        endedStream = {
          ...s,
          status: "Recorded",
          replayUrl: finalReplayUrl,
          streamUrl: s.streamUrl || finalReplayUrl,
          duration: s.duration === "LIVE" ? duration : s.duration || duration,
          endedAt: new Date().toISOString(),
        };
        return endedStream;
      })
    );

    if (saveToGallery && endedStream && endedStream.replayUrl) {
      setVideosList(prev => [
        {
          id: Date.now(),
          title: endedStream.title,
          thumbnail: endedStream.thumbnail || "/images/heroes/matches.jpg",
          url: endedStream.replayUrl,
          platform: endedStream.platform,
          category: endedStream.type === "Show" ? "Show Replay" : "Full Replay",
          date: endedStream.date,
          duration: endedStream.duration,
          featured: false,
          description: endedStream.description,
        },
        ...prev,
      ]);
    }
  };

  // CHAMPIONS & HONORS CRUD
  const addChampion = (champion) => {
    const champObj = {
      id: Date.now(),
      logo: "/images/logo/placeholder-logo.jpg",
      coverImage: "/images/heroes/champions.jpg",
      description: `Champions of the ${champion.edition} Rashid Abdalla Supacup.`,
      stats: { matches: 7, wins: 6, goals: 18, cleanSheets: 4 },
      final: {
        opponent: champion.opponent || "Runner Up FC",
        score: champion.score || "2 - 1",
        venue: champion.venue || "Ukunda Stadium",
        date: champion.date || "25 Jul 2026",
        kickoff: "3:00 PM",
        playerOfTheMatch: champion.mvp || "Player of Match",
        referee: "Main Referee"
      },
      matchStatistics: { possession: "55%", shots: "14", shotsOnTarget: "8", corners: "6" },
      timeline: [
        { minute: "23'", type: "goal", player: champion.mvp || "Striker", description: "Opener goal" },
        { minute: "78'", type: "goal", player: "Forward", description: "Winning goal" }
      ],
      lineups: { home: [], away: [] },
      awards: ["Tournament Champions", "Gold Trophy"],
      topScorer: { name: champion.mvp || "Top Scorer", goals: 5 },
      topAssist: { name: "Playmaker", assists: 4 },
      bestGoalkeeper: { name: "Goalkeeper", cleanSheets: 4 },
      ...champion
    };
    setChampionsList(prev => [champObj, ...prev]);
  };

  const deleteChampion = (champId) => {
    setChampionsList(prev => prev.filter(c => c.id !== champId));
  };

  const addBestPlayer = (awardData) => {
    const item = {
      id: Date.now(),
      image: "/images/logo/placeholder-player.jpg",
      award: "Best Player",
      achievements: ["Best Player of the Tournament"],
      stats: [{ label: "Goals", value: awardData.goals || 5 }, { label: "Assists", value: awardData.assists || 4 }],
      ...awardData
    };
    setBestPlayersList(prev => [item, ...prev]);
  };

  const deleteBestPlayer = (id) => {
    setBestPlayersList(prev => prev.filter(p => p.id !== id));
  };

  const addGoldenBoot = (awardData) => {
    const item = {
      id: Date.now(),
      image: "/images/logo/placeholder-player.jpg",
      award: "Golden Boot",
      achievements: ["Top Scorer of the Tournament"],
      stats: [{ label: "Goals", value: awardData.goals || 8 }],
      ...awardData
    };
    setGoldenBootsList(prev => [item, ...prev]);
  };

  const deleteGoldenBoot = (id) => {
    setGoldenBootsList(prev => prev.filter(p => p.id !== id));
  };

  const addBestGoalkeeper = (awardData) => {
    const item = {
      id: Date.now(),
      image: "/images/logo/placeholder-player.jpg",
      award: "Best Goalkeeper",
      achievements: ["Golden Glove Award Winner"],
      stats: [{ label: "Clean Sheets", value: awardData.cleanSheets || 4 }],
      ...awardData
    };
    setBestGoalkeepersList(prev => [item, ...prev]);
  };

  const deleteBestGoalkeeper = (id) => {
    setBestGoalkeepersList(prev => prev.filter(g => g.id !== id));
  };

  const resetAllData = () => {
    setMatches(initialMatchesData);
    setTeams(initialTeamsData);
    setPlayersList(initialPlayersData);
    setNewsList(initialNewsData);
    setGalleryList(initialGalleryData);
    setVideosList(initialVideosData);
    setStreams(initialStreamsData);
    setChampionsList(initialChampionsData);
    setBestPlayersList(initialBestPlayersData);
    setGoldenBootsList(initialGoldenBootsData);
    setBestGoalkeepersList(initialBestGoalkeepersData);
    localStorage.clear();
  };

  return (
    <TournamentContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        matches,
        teams,
        playersList,
        newsList,
        galleryList,
        videosList,
        streams,
        championsList,
        bestPlayersList,
        goldenBootsList,
        bestGoalkeepersList,
        updateMatchResult,
        addMatch,
        deleteMatch,
        addTeam,
        updateTeam,
        deleteTeam,
        addPlayer,
        updatePlayer,
        deletePlayer,
        addNews,
        updateNews,
        deleteNews,
        addGalleryItem,
        deleteGalleryItem,
        addVideoItem,
        deleteVideoItem,
        addStream,
        updateStream,
        deleteStream,
        goLiveStream,
        endStreamAndSaveReplay,
        addChampion,
        deleteChampion,
        addBestPlayer,
        deleteBestPlayer,
        addGoldenBoot,
        deleteGoldenBoot,
        addBestGoalkeeper,
        deleteBestGoalkeeper,
        resetAllData,
      }}
    >
      {children}
    </TournamentContext.Provider>
  );
};

export const useTournament = () => {
  const context = useContext(TournamentContext);
  if (!context) {
    throw new Error("useTournament must be used within a TournamentProvider");
  }
  return context;
};
