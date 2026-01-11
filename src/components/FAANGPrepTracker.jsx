/* eslint-disable react-hooks/immutability */
import React, { useState, useEffect } from "react";
import {
  CheckSquare,
  Square,
  Calendar,
  TrendingUp,
  Target,
  Award,
  BookOpen,
  Code,
  Database,
} from "lucide-react";

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom right, #eef2ff, #ffffff, #faf5ff)",
    padding: "20px",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  maxWidth: {
    maxWidth: "1400px",
    margin: "0 auto",
  },
  card: {
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    padding: "24px",
    marginBottom: "24px",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "16px",
    flexWrap: "wrap",
    gap: "16px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#1f2937",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  subtitle: {
    color: "#6b7280",
    marginTop: "4px",
  },
  progressNum: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#4f46e5",
    textAlign: "right",
  },
  progressLabel: {
    fontSize: "14px",
    color: "#6b7280",
    textAlign: "right",
  },
  progressBar: {
    width: "100%",
    height: "16px",
    background: "#e5e7eb",
    borderRadius: "9999px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(to right, #4f46e5, #9333ea)",
    borderRadius: "9999px",
    transition: "width 0.5s",
  },
  tabs: {
    display: "flex",
    gap: "8px",
    overflowX: "auto",
    padding: "8px",
  },
  tab: {
    padding: "12px 24px",
    borderRadius: "12px",
    fontWeight: "500",
    border: "none",
    cursor: "pointer",
    whiteSpace: "nowrap",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  tabActive: {
    background: "#4f46e5",
    color: "white",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  tabInactive: {
    background: "transparent",
    color: "#6b7280",
  },
  dayCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "16px",
    marginBottom: "16px",
    transition: "box-shadow 0.2s",
  },
  dayBadge: {
    display: "inline-block",
    background: "#e0e7ff",
    color: "#4338ca",
    padding: "4px 12px",
    borderRadius: "9999px",
    fontSize: "14px",
    fontWeight: "600",
  },
  taskSection: {
    marginBottom: "12px",
    paddingLeft: "16px",
    borderLeft: "4px solid #4f46e5",
  },
  taskButton: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px",
  },
  input: {
    width: "100%",
    padding: "8px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
  },
  textarea: {
    width: "100%",
    padding: "8px 16px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "inherit",
    resize: "vertical",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "16px",
  },
  scrollArea: {
    maxHeight: "600px",
    overflowY: "auto",
    paddingRight: "8px",
  },
};

const FAANGPrepTracker = () => {
  const [activeTab, setActiveTab] = useState("calendar");
  const [days, setDays] = useState([]);
  const [mockInterviews, setMockInterviews] = useState([]);

  useEffect(() => {
    const savedDays = localStorage.getItem("faang_days");
    const savedMocks = localStorage.getItem("faang_mocks");

    if (savedDays && savedMocks) {
      setDays(JSON.parse(savedDays));
      setMockInterviews(JSON.parse(savedMocks));
    } else {
      const initialDays = Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        date: new Date(2026, 0, 12 + i).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        dsa: {
          completed: false,
          topic: getDSATopic(i + 1),
          problems: getDSAProblems(i + 1),
        },
        systemDesign: {
          completed: false,
          topic: getSDTopic(i + 1),
        },
      }));

      const initialMocks = [
        {
          week: 1,
          date: "",
          dsaScore: 0,
          sdScore: 0,
          company: "Google",
          feedback: "",
        },
        {
          week: 2,
          date: "",
          dsaScore: 0,
          sdScore: 0,
          company: "Amazon",
          feedback: "",
        },
        {
          week: 3,
          date: "",
          dsaScore: 0,
          sdScore: 0,
          company: "Meta",
          feedback: "",
        },
        {
          week: 4,
          date: "",
          dsaScore: 0,
          sdScore: 0,
          company: "Uber",
          feedback: "",
        },
      ];

      setDays(initialDays);
      setMockInterviews(initialMocks);

      localStorage.setItem("faang_days", JSON.stringify(initialDays));
      localStorage.setItem("faang_mocks", JSON.stringify(initialMocks));
    }
  }, []);

  useEffect(() => {
    if (days.length > 0) {
      localStorage.setItem("faang_days", JSON.stringify(days));
    }
  }, [days]);

  useEffect(() => {
    if (mockInterviews.length > 0) {
      localStorage.setItem("faang_mocks", JSON.stringify(mockInterviews));
    }
  }, [mockInterviews]);

  const getDSATopic = (day) => {
    const topics = {
      1: "Arrays - Easy",
      2: "Arrays - Medium",
      3: "Two Pointers",
      4: "Sliding Window",
      5: "Hash Maps",
      6: "Strings",
      7: "Mock Interview",
      8: "LinkedList - Basics",
      9: "LinkedList - Advanced",
      10: "Stacks",
      11: "Queues",
      12: "Binary Search",
      13: "Recursion",
      14: "Mock Interview",
      15: "Trees - Traversal",
      16: "Trees - BST",
      17: "Graphs - DFS/BFS",
      18: "Graphs - Advanced",
      19: "Dynamic Programming - 1D",
      20: "Dynamic Programming - 2D",
      21: "Mock Interview",
      22: "Backtracking",
      23: "Greedy",
      24: "Heap/Priority Queue",
      25: "Tries",
      26: "Union Find",
      27: "Advanced DP",
      28: "Mock Interview",
      29: "Mixed Hard Problems",
      30: "Final Review",
    };
    return topics[day] || "Practice";
  };

  const getDSAProblems = (day) => {
    const problems = {
      1: ["Two Sum", "Best Time to Buy/Sell Stock", "Contains Duplicate"],
      2: ["3Sum", "Container With Most Water", "Product of Array Except Self"],
      3: [
        "Valid Palindrome",
        "Two Sum II",
        "Remove Duplicates from Sorted Array",
      ],
      4: [
        "Longest Substring Without Repeating",
        "Max Consecutive Ones",
        "Minimum Window Substring",
      ],
      5: ["Group Anagrams", "Top K Frequent Elements", "Valid Anagram"],
      6: [
        "Longest Palindromic Substring",
        "Longest Common Prefix",
        "String to Integer",
      ],
      7: ["Mock Interview Day - Review Week 1"],
      8: ["Reverse Linked List", "Merge Two Sorted Lists", "Linked List Cycle"],
      9: ["Reorder List", "Remove Nth Node", "Copy List with Random Pointer"],
      10: [
        "Valid Parentheses",
        "Min Stack",
        "Evaluate Reverse Polish Notation",
      ],
      11: [
        "Implement Queue using Stacks",
        "Design Circular Queue",
        "Sliding Window Maximum",
      ],
      12: [
        "Binary Search",
        "Search in Rotated Sorted Array",
        "Find Minimum in Rotated",
      ],
      13: ["Fibonacci Number", "Climbing Stairs", "Generate Parentheses"],
      14: ["Mock Interview Day - Review Week 2"],
      15: [
        "Inorder/Preorder/Postorder",
        "Level Order Traversal",
        "Max Depth of Binary Tree",
      ],
      16: [
        "Validate BST",
        "Lowest Common Ancestor",
        "Kth Smallest Element in BST",
      ],
      17: ["Number of Islands", "Clone Graph", "Pacific Atlantic Water Flow"],
      18: ["Course Schedule", "Word Ladder", "Alien Dictionary"],
      19: ["Climbing Stairs", "House Robber", "Longest Increasing Subsequence"],
      20: ["Unique Paths", "Longest Common Subsequence", "Edit Distance"],
      21: ["Mock Interview Day - Review Week 3"],
      22: ["Subsets", "Permutations", "Combination Sum"],
      23: ["Jump Game", "Gas Station", "Meeting Rooms II"],
      24: [
        "Kth Largest Element",
        "Merge K Sorted Lists",
        "Top K Frequent Words",
      ],
      25: ["Implement Trie", "Word Search II", "Design Add and Search Words"],
      26: [
        "Number of Connected Components",
        "Graph Valid Tree",
        "Accounts Merge",
      ],
      27: [
        "Burst Balloons",
        "Regular Expression Matching",
        "Interleaving String",
      ],
      28: ["Mock Interview Day - Review Week 4"],
      29: [
        "Hard Mix: Median of Two Sorted Arrays",
        "Trapping Rain Water",
        "Serialize/Deserialize",
      ],
      30: ["Review all patterns", "Speed practice", "Weakness areas"],
    };
    return problems[day] || ["Review and Practice"];
  };

  const getSDTopic = (day) => {
    const topics = {
      1: "Scalability Basics",
      2: "Load Balancing",
      3: "Caching Strategies",
      4: "Database Sharding",
      5: "CAP Theorem",
      6: "Consistent Hashing",
      7: "Review Week 1",
      8: "Design URL Shortener",
      9: "Design Pastebin",
      10: "Design Instagram",
      11: "Design Twitter",
      12: "Design YouTube",
      13: "Design Messenger",
      14: "Review Week 2",
      15: "Design Uber",
      16: "Design Netflix",
      17: "Design Ticketmaster",
      18: "Design Web Crawler",
      19: "Design API Rate Limiter",
      20: "Design Search Autocomplete",
      21: "Review Week 3",
      22: "Design Dropbox",
      23: "Design Notification System",
      24: "Design News Feed",
      25: "Design Payment System",
      26: "Design Chat System",
      27: "Design Live Streaming",
      28: "Review Week 4",
      29: "Design E-commerce Platform",
      30: "Design Distributed Cache",
    };
    return topics[day] || "Practice";
  };

  const toggleTask = (dayIndex, type) => {
    const newDays = [...days];
    newDays[dayIndex][type].completed = !newDays[dayIndex][type].completed;
    setDays(newDays);
  };

  const calculateProgress = () => {
    const totalTasks = days.length * 2;
    const completedTasks = days.reduce((acc, day) => {
      return (
        acc + (day.dsa.completed ? 1 : 0) + (day.systemDesign.completed ? 1 : 0)
      );
    }, 0);
    return Math.round((completedTasks / totalTasks) * 100);
  };

  const getWeeklyStats = (weekNum) => {
    const startDay = (weekNum - 1) * 7;
    const endDay = Math.min(startDay + 7, 30);
    const weekDays = days.slice(startDay, endDay);

    const dsaCompleted = weekDays.filter((d) => d.dsa.completed).length;
    const sdCompleted = weekDays.filter((d) => d.systemDesign.completed).length;
    const total = weekDays.length * 2;
    const completed = dsaCompleted + sdCompleted;

    return {
      dsaCompleted,
      sdCompleted,
      percentage: Math.round((completed / total) * 100),
    };
  };

  const updateMockInterview = (index, field, value) => {
    const newMocks = [...mockInterviews];
    newMocks[index][field] = value;
    setMockInterviews(newMocks);
  };

  const getCompanyFocus = (company) => {
    const focus = {
      Google: {
        dsa: "Trees, Graphs, DP",
        sd: "Scalability, Distributed Systems",
      },
      Amazon: {
        dsa: "Arrays, Strings, OOP",
        sd: "E-commerce, High Availability",
      },
      Meta: {
        dsa: "Graphs, DFS/BFS, Hash Maps",
        sd: "Social Networks, Real-time Systems",
      },
      Microsoft: {
        dsa: "LinkedLists, Trees, Recursion",
        sd: "Cloud Infrastructure, APIs",
      },
      Uber: {
        dsa: "Graphs, Geospatial, Optimization",
        sd: "Location Services, Real-time Matching",
      },
      Netflix: {
        dsa: "Strings, Arrays, Queues",
        sd: "Video Streaming, CDN, Recommendations",
      },
    };
    return focus[company] || { dsa: "General", sd: "General" };
  };

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        <div style={styles.card}>
          <div style={styles.header}>
            <div>
              <h1 style={styles.title}>
                <Target color="#4f46e5" size={36} />
                30-Day FAANG Interview Prep
              </h1>
              <p style={styles.subtitle}>
                Your personalized journey to land your dream job
              </p>
            </div>
            <div>
              <div style={styles.progressNum}>{calculateProgress()}%</div>
              <div style={styles.progressLabel}>Overall Progress</div>
            </div>
          </div>

          <div style={styles.progressBar}>
            <div
              style={{
                ...styles.progressFill,
                width: `${calculateProgress()}%`,
              }}
            />
          </div>
        </div>

        <div style={styles.card}>
          <div style={styles.tabs}>
            {["calendar", "progress", "mocks", "companies"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.tab,
                  ...(activeTab === tab
                    ? styles.tabActive
                    : styles.tabInactive),
                }}
              >
                {tab === "calendar" && <Calendar size={18} />}
                {tab === "progress" && <TrendingUp size={18} />}
                {tab === "mocks" && <Award size={18} />}
                {tab === "companies" && <Target size={18} />}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "calendar" && (
          <div style={styles.card}>
            <h2
              style={{
                ...styles.title,
                fontSize: "24px",
                marginBottom: "24px",
              }}
            >
              <Calendar color="#4f46e5" />
              Daily Plan
            </h2>
            <div style={styles.scrollArea}>
              {days.map((day, index) => (
                <div key={day.day} style={styles.dayCard}>
                  <div style={{ marginBottom: "12px" }}>
                    <span style={styles.dayBadge}>Day {day.day}</span>
                    <span
                      style={{
                        marginLeft: "8px",
                        color: "#6b7280",
                        fontSize: "14px",
                      }}
                    >
                      {day.date}
                    </span>
                  </div>

                  <div style={styles.taskSection}>
                    <div
                      style={{
                        display: "flex",
                        gap: "12px",
                        alignItems: "start",
                      }}
                    >
                      <button
                        onClick={() => toggleTask(index, "dsa")}
                        style={styles.taskButton}
                      >
                        {day.dsa.completed ? (
                          <CheckSquare color="#22c55e" size={24} />
                        ) : (
                          <Square color="#9ca3af" size={24} />
                        )}
                      </button>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "4px",
                          }}
                        >
                          <Code color="#4f46e5" size={18} />
                          <span style={{ fontWeight: "600" }}>
                            DSA (1 hour):
                          </span>
                          <span style={{ color: "#4f46e5", fontWeight: "500" }}>
                            {day.dsa.topic}
                          </span>
                        </div>
                        <ul
                          style={{
                            marginLeft: "24px",
                            fontSize: "14px",
                            color: "#6b7280",
                          }}
                        >
                          {day.dsa.problems.map((problem, i) => (
                            <li key={i} style={{ marginBottom: "4px" }}>
                              • {problem}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ ...styles.taskSection, borderColor: "#9333ea" }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: "12px",
                        alignItems: "start",
                      }}
                    >
                      <button
                        onClick={() => toggleTask(index, "systemDesign")}
                        style={styles.taskButton}
                      >
                        {day.systemDesign.completed ? (
                          <CheckSquare color="#22c55e" size={24} />
                        ) : (
                          <Square color="#9ca3af" size={24} />
                        )}
                      </button>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <Database color="#9333ea" size={18} />
                          <span style={{ fontWeight: "600" }}>
                            System Design (1 hour):
                          </span>
                          <span style={{ color: "#9333ea", fontWeight: "500" }}>
                            {day.systemDesign.topic}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "progress" && (
          <div>
            <div style={styles.grid}>
              {[1, 2, 3, 4].map((week) => {
                const stats = getWeeklyStats(week);
                return (
                  <div key={week} style={styles.card}>
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        marginBottom: "16px",
                      }}
                    >
                      Week {week}
                    </h3>
                    <div style={{ marginBottom: "12px" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "14px",
                          marginBottom: "4px",
                        }}
                      >
                        <span>DSA</span>
                        <span style={{ color: "#4f46e5", fontWeight: "600" }}>
                          {stats.dsaCompleted}/7
                        </span>
                      </div>
                      <div style={styles.progressBar}>
                        <div
                          style={{
                            ...styles.progressFill,
                            width: `${(stats.dsaCompleted / 7) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    <div style={{ marginBottom: "12px" }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          fontSize: "14px",
                          marginBottom: "4px",
                        }}
                      >
                        <span>System Design</span>
                        <span style={{ color: "#9333ea", fontWeight: "600" }}>
                          {stats.sdCompleted}/7
                        </span>
                      </div>
                      <div style={styles.progressBar}>
                        <div
                          style={{
                            ...styles.progressFill,
                            background: "#9333ea",
                            width: `${(stats.sdCompleted / 7) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    <div
                      style={{
                        textAlign: "center",
                        paddingTop: "12px",
                        borderTop: "1px solid #e5e7eb",
                      }}
                    >
                      <div style={{ fontSize: "24px", fontWeight: "bold" }}>
                        {stats.percentage}%
                      </div>
                      <div style={{ fontSize: "12px", color: "#6b7280" }}>
                        Week Progress
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "mocks" && (
          <div style={styles.card}>
            <h2
              style={{
                ...styles.title,
                fontSize: "24px",
                marginBottom: "24px",
              }}
            >
              <Award color="#4f46e5" />
              Mock Interview Tracker
            </h2>
            {mockInterviews.map((mock, index) => (
              <div key={index} style={{ ...styles.card, marginBottom: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                  }}
                >
                  <h3 style={{ fontSize: "20px", fontWeight: "bold" }}>
                    Week {mock.week} Mock
                  </h3>
                  <span
                    style={{
                      background: "#e0e7ff",
                      color: "#4338ca",
                      padding: "8px 16px",
                      borderRadius: "8px",
                      fontWeight: "600",
                    }}
                  >
                    {mock.company}
                  </span>
                </div>

                <div style={styles.grid}>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "14px",
                        fontWeight: "500",
                        marginBottom: "8px",
                      }}
                    >
                      Date
                    </label>
                    <input
                      type="date"
                      value={mock.date}
                      onChange={(e) =>
                        updateMockInterview(index, "date", e.target.value)
                      }
                      style={styles.input}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "14px",
                        fontWeight: "500",
                        marginBottom: "8px",
                      }}
                    >
                      DSA Score (0-10)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={mock.dsaScore}
                      onChange={(e) =>
                        updateMockInterview(
                          index,
                          "dsaScore",
                          parseInt(e.target.value) || 0
                        )
                      }
                      style={styles.input}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "14px",
                        fontWeight: "500",
                        marginBottom: "8px",
                      }}
                    >
                      System Design Score (0-10)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={mock.sdScore}
                      onChange={(e) =>
                        updateMockInterview(
                          index,
                          "sdScore",
                          parseInt(e.target.value) || 0
                        )
                      }
                      style={styles.input}
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "14px",
                        fontWeight: "500",
                        marginBottom: "8px",
                      }}
                    >
                      Overall
                    </label>
                    <div
                      style={{
                        padding: "8px 16px",
                        background: "#f3f4f6",
                        borderRadius: "8px",
                        textAlign: "center",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "24px",
                          fontWeight: "bold",
                          color: "#4f46e5",
                        }}
                      >
                        {mock.dsaScore + mock.sdScore}/20
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: "16px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "500",
                      marginBottom: "8px",
                    }}
                  >
                    Feedback & Areas to Improve
                  </label>
                  <textarea
                    value={mock.feedback}
                    onChange={(e) =>
                      updateMockInterview(index, "feedback", e.target.value)
                    }
                    rows="3"
                    style={styles.textarea}
                    placeholder="What went well? What needs improvement?"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "companies" && (
          <div style={styles.card}>
            <h2
              style={{
                ...styles.title,
                fontSize: "24px",
                marginBottom: "24px",
              }}
            >
              <Target color="#4f46e5" />
              Company-Specific Interview Focus
            </h2>
            <div style={styles.grid}>
              {["Google", "Amazon", "Meta", "Microsoft", "Uber", "Netflix"].map(
                (company) => {
                  const focus = getCompanyFocus(company);
                  return (
                    <div
                      key={company}
                      style={{ ...styles.card, border: "2px solid #e5e7eb" }}
                    >
                      <h3
                        style={{
                          fontSize: "20px",
                          fontWeight: "bold",
                          marginBottom: "16px",
                        }}
                      >
                        {company}
                      </h3>
                      <div style={{ marginBottom: "16px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "8px",
                          }}
                        >
                          <Code color="#4f46e5" size={18} />
                          <span style={{ fontWeight: "600" }}>DSA Focus:</span>
                        </div>
                        <p
                          style={{
                            fontSize: "14px",
                            color: "#6b7280",
                            paddingLeft: "26px",
                          }}
                        >
                          {focus.dsa}
                        </p>
                      </div>
                      <div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "8px",
                          }}
                        >
                          <Database color="#9333ea" size={18} />
                          <span style={{ fontWeight: "600" }}>
                            System Design Focus:
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: "14px",
                            color: "#6b7280",
                            paddingLeft: "26px",
                          }}
                        >
                          {focus.sd}
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        )}

        <div
          style={{
            ...styles.card,
            background: "linear-gradient(to right, #4f46e5, #9333ea)",
            color: "white",
          }}
        >
          <h3
            style={{
              fontSize: "20px",
              fontWeight: "bold",
              marginBottom: "12px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <BookOpen size={24} />
            Pro Tips for Success
          </h3>
          <ul style={{ fontSize: "14px", lineHeight: "1.8" }}>
            <li>✅ Complete at least 5/7 days per week to stay on track</li>
            <li>
              ✅ Schedule mock interviews every 7 days to measure progress
            </li>
            <li>
              ✅ Focus on understanding patterns, not memorizing solutions
            </li>
            <li>✅ Always explain your approach out loud during practice</li>
            <li>✅ Review and redo problems you struggled with</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FAANGPrepTracker;
