import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Award, 
  Cpu, 
  LogOut, 
  Terminal, 
  CheckCircle2, 
  Layers, 
  Clock, 
  Building, 
  MapPin, 
  ExternalLink, 
  Zap, 
  AlertTriangle,
  Play,
  RotateCcw,
  Check,
  ChevronRight,
  Target,
  FileText,
  Activity,
  User,
  AlertCircle,
  TrendingUp,
  BookOpen,
  FileCheck,
  ChevronDown,
  Github,
  Linkedin,
  Briefcase,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FullOnboardingData } from '../types';
import UnifiedPortfolio from './UnifiedPortfolio';
import { trackPortfolioEvent, getCustomPortfolioData, saveCustomPortfolioData } from '../utils/portfolioTracker';
import PortfolioForm from './PortfolioForm';
import PortfolioDisplay from './PortfolioDisplay';
import { supabase } from '../App';

interface FresherDashboardProps {
  onboardingData: FullOnboardingData;
  onReset: () => void;
  globalTickets?: any[];
  setGlobalTickets?: React.Dispatch<React.SetStateAction<any[]>>;
}

// Sub-Types for interactive modules
type QuestionStatus = 'Unattempted' | 'In Progress' | 'Solved';

interface DSAQuestion {
  id: string;
  questionName: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  platform: 'LeetCode' | 'GeeksforGeeks' | 'HackerRank';
  url: string;
}

interface Hackathon {
  id: string;
  title: string;
  organizer: string;
  date: string;
  countdown: string;
  url: string;
  description: string;
}

interface Internship {
  id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  tags: string[];
  url: string;
}

interface SkillGap {
  id: string;
  name: string;
  description: string;
  bridged: boolean;
  complexity: 'Easy' | 'Medium' | 'Hard';
  syllabus: string;
  codeSnippet: string;
  quizQuestion: string;
  quizOptions: string[];
  correctOptionIndex: number;
}

const dsaData: Record<string, DSAQuestion[]> = {
  google: [
    { id: "g1", questionName: "Median of Two Sorted Arrays", difficulty: "Hard", category: "Arrays/Binary Search", platform: "LeetCode", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
    { id: "g2", questionName: "LRU Cache", difficulty: "Medium", category: "Design/Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/lru-cache/" },
    { id: "g3", questionName: "Word Ladder", difficulty: "Hard", category: "Graphs/BFS", platform: "LeetCode", url: "https://leetcode.com/problems/word-ladder/" },
    { id: "g4", questionName: "Number of Islands", difficulty: "Medium", category: "Graphs/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-islands/" },
    { id: "g5", questionName: "Merge k Sorted Lists", difficulty: "Hard", category: "Heap/Priority Queue", platform: "LeetCode", url: "https://leetcode.com/problems/merge-k-sorted-lists/" },
    { id: "g6", questionName: "Trapping Rain Water", difficulty: "Hard", category: "Arrays/Two Pointers", platform: "LeetCode", url: "https://leetcode.com/problems/trapping-rain-water/" },
    { id: "g7", questionName: "Search in Rotated Sorted Array", difficulty: "Medium", category: "Binary Search", platform: "LeetCode", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
    { id: "g8", questionName: "Longest Consecutive Sequence", difficulty: "Medium", category: "Hash Table", platform: "LeetCode", url: "https://leetcode.com/problems/longest-consecutive-sequence/" },
    { id: "g9", questionName: "Maximum Subarray", difficulty: "Medium", category: "Dynamic Programming", platform: "LeetCode", url: "https://leetcode.com/problems/maximum-subarray/" },
    { id: "g10", questionName: "Binary Tree Maximum Path Sum", difficulty: "Hard", category: "Trees/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
    { id: "g11", questionName: "Find Median from Data Stream", difficulty: "Hard", category: "Heap/Priority Queue", platform: "LeetCode", url: "https://leetcode.com/problems/find-median-from-data-stream/" },
    { id: "g12", questionName: "Longest Increasing Path in a Matrix", difficulty: "Hard", category: "Dynamic Programming/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/" },
    { id: "g13", questionName: "Course Schedule II", difficulty: "Medium", category: "Graphs/Topological Sort", platform: "LeetCode", url: "https://leetcode.com/problems/course-schedule-ii/" },
    { id: "g14", questionName: "Decode String", difficulty: "Medium", category: "Stacks", platform: "LeetCode", url: "https://leetcode.com/problems/decode-string/" },
    { id: "g15", questionName: "Word Search II", difficulty: "Hard", category: "Trie/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/word-search-ii/" },
    { id: "g16", questionName: "Expressive Words", difficulty: "Medium", category: "Strings/Two Pointers", platform: "LeetCode", url: "https://leetcode.com/problems/expressive-words/" },
    { id: "g17", questionName: "Delete Nodes And Return Forest", difficulty: "Medium", category: "Trees/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/delete-nodes-and-return-forest/" },
    { id: "g18", questionName: "Bulls and Cows", difficulty: "Medium", category: "Hash Table/Strings", platform: "LeetCode", url: "https://leetcode.com/problems/bulls-and-cows/" },
    { id: "g19", questionName: "Evaluate Division", difficulty: "Medium", category: "Graphs/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/evaluate-division/" },
    { id: "g20", questionName: "Cracking the Safe", difficulty: "Hard", category: "Graphs/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/cracking-the-safe/" }
  ],
  amazon: [
    { id: "a1", questionName: "Two Sum", difficulty: "Easy", category: "Arrays/Hash Table", platform: "LeetCode", url: "https://leetcode.com/problems/two-sum/" },
    { id: "a2", questionName: "K Closest Points to Origin", difficulty: "Medium", category: "Heap/Divide and Conquer", platform: "LeetCode", url: "https://leetcode.com/problems/k-closest-points-to-origin/" },
    { id: "a3", questionName: "Course Schedule", difficulty: "Medium", category: "Graphs/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/course-schedule/" },
    { id: "a4", questionName: "Product of Array Except Self", difficulty: "Medium", category: "Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/product-of-array-except-self/" },
    { id: "a5", questionName: "Integer to English Words", difficulty: "Hard", category: "Strings/Math", platform: "LeetCode", url: "https://leetcode.com/problems/integer-to-english-words/" },
    { id: "a6", questionName: "Reorder Data in Log Files", difficulty: "Easy", category: "Strings/Sorting", platform: "LeetCode", url: "https://leetcode.com/problems/reorder-data-in-log-files/" },
    { id: "a7", questionName: "Subtree of Another Tree", difficulty: "Easy", category: "Trees", platform: "LeetCode", url: "https://leetcode.com/problems/subtree-of-another-tree/" },
    { id: "a8", questionName: "Rotting Oranges", difficulty: "Medium", category: "Graphs/BFS", platform: "LeetCode", url: "https://leetcode.com/problems/rotting-oranges/" },
    { id: "a9", questionName: "Critical Connections in a Network", difficulty: "Hard", category: "Graphs/Tarjan", platform: "LeetCode", url: "https://leetcode.com/problems/critical-connections-in-a-network/" },
    { id: "a10", questionName: "Merge Intervals", difficulty: "Medium", category: "Arrays/Sorting", platform: "LeetCode", url: "https://leetcode.com/problems/merge-intervals/" },
    { id: "a11", questionName: "Best Time to Buy and Sell Stock", difficulty: "Easy", category: "Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
    { id: "a12", questionName: "Container With Most Water", difficulty: "Medium", category: "Two Pointers", platform: "LeetCode", url: "https://leetcode.com/problems/container-with-most-water/" },
    { id: "a13", questionName: "Valid Parentheses", difficulty: "Easy", category: "Stacks", platform: "LeetCode", url: "https://leetcode.com/problems/valid-parentheses/" },
    { id: "a14", questionName: "Min Cost to Connect Ropes", difficulty: "Medium", category: "Heap/Priority Queue", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/connect-n-ropes-with-minimum-cost/" },
    { id: "a15", questionName: "Three Sum", difficulty: "Medium", category: "Two Pointers", platform: "LeetCode", url: "https://leetcode.com/problems/3sum/" },
    { id: "a16", questionName: "Word Search", difficulty: "Medium", category: "Backtracking", platform: "LeetCode", url: "https://leetcode.com/problems/word-search/" },
    { id: "a17", questionName: "Optimal Utilization", difficulty: "Medium", category: "Two Pointers", platform: "LeetCode", url: "https://leetcode.com/problems/optimal-utilization/" },
    { id: "a18", questionName: "Top K Frequent Words", difficulty: "Medium", category: "Heap/Trie", platform: "LeetCode", url: "https://leetcode.com/problems/top-k-frequent-words/" },
    { id: "a19", questionName: "Prison Cells After N Days", difficulty: "Medium", category: "Hash Table/Math", platform: "LeetCode", url: "https://leetcode.com/problems/prison-cells-after-n-days/" },
    { id: "a20", questionName: "Partition Labels", difficulty: "Medium", category: "Two Pointers/Greedy", platform: "LeetCode", url: "https://leetcode.com/problems/partition-labels/" }
  ],
  microsoft: [
    { id: "m1", questionName: "Sign of the Product of an Array", difficulty: "Easy", category: "Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/sign-of-the-product-of-an-array/" },
    { id: "m2", questionName: "String to Integer (atoi)", difficulty: "Medium", category: "Strings", platform: "LeetCode", url: "https://leetcode.com/problems/string-to-integer-atoi/" },
    { id: "m3", questionName: "Binary Tree Zigzag Level Order Traversal", difficulty: "Medium", category: "Trees/BFS", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/" },
    { id: "m4", questionName: "Reverse Nodes in k-Group", difficulty: "Hard", category: "Linked List", platform: "LeetCode", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
    { id: "m5", questionName: "Min Deletions to Make Frequency Unique", difficulty: "Medium", category: "Greedy/Strings", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/" },
    { id: "m6", questionName: "Meeting Rooms II", difficulty: "Medium", category: "Heap/Greedy", platform: "LeetCode", url: "https://leetcode.com/problems/meeting-rooms-ii/" },
    { id: "m7", questionName: "Next Permutation", difficulty: "Medium", category: "Arrays/Two Pointers", platform: "LeetCode", url: "https://leetcode.com/problems/next-permutation/" },
    { id: "m8", questionName: "Find N Unique Integers Sum up to Zero", difficulty: "Easy", category: "Math", platform: "LeetCode", url: "https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/" },
    { id: "m9", questionName: "Inorder Successor in BST", difficulty: "Medium", category: "Trees", platform: "LeetCode", url: "https://leetcode.com/problems/inorder-successor-in-bst/" },
    { id: "m10", questionName: "Group Anagrams", difficulty: "Medium", category: "Hash Table", platform: "LeetCode", url: "https://leetcode.com/problems/group-anagrams/" },
    { id: "m11", questionName: "Compare Version Numbers", difficulty: "Medium", category: "Strings", platform: "LeetCode", url: "https://leetcode.com/problems/compare-version-numbers/" },
    { id: "m12", questionName: "Wildcard Matching", difficulty: "Hard", category: "Dynamic Programming", platform: "LeetCode", url: "https://leetcode.com/problems/wildcard-matching/" },
    { id: "m13", questionName: "Serialize and Deserialize Binary Tree", difficulty: "Hard", category: "Trees/Design", platform: "LeetCode", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },
    { id: "m14", questionName: "Numbers With Same Consecutive Differences", difficulty: "Medium", category: "DFS/Backtracking", platform: "LeetCode", url: "https://leetcode.com/problems/numbers-with-same-consecutive-differences/" },
    { id: "m15", questionName: "Min Cost Climbing Stairs", difficulty: "Easy", category: "Dynamic Programming", platform: "LeetCode", url: "https://leetcode.com/problems/min-cost-climbing-stairs/" },
    { id: "m16", questionName: "Count Good Nodes in Binary Tree", difficulty: "Medium", category: "Trees/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/" },
    { id: "m17", questionName: "Spiral Matrix", difficulty: "Medium", category: "Arrays/Matrix", platform: "LeetCode", url: "https://leetcode.com/problems/spiral-matrix/" },
    { id: "m18", questionName: "Remove K Digits", difficulty: "Medium", category: "Stacks/Greedy", platform: "LeetCode", url: "https://leetcode.com/problems/remove-k-digits/" },
    { id: "m19", questionName: "Maximal Square", difficulty: "Medium", category: "Dynamic Programming", platform: "LeetCode", url: "https://leetcode.com/problems/maximal-square/" },
    { id: "m20", questionName: "Valid Parentheses Checker", difficulty: "Easy", category: "Stacks", platform: "LeetCode", url: "https://leetcode.com/problems/valid-parentheses/" }
  ],
  meta: [
    { id: "me1", questionName: "Subarray Sum Equals K", difficulty: "Medium", category: "Arrays/Hash Table", platform: "LeetCode", url: "https://leetcode.com/problems/subarray-sum-equals-k/" },
    { id: "me2", questionName: "Minimum Window Substring", difficulty: "Hard", category: "Sliding Window", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-window-substring/" },
    { id: "me3", questionName: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", category: "Trees", platform: "LeetCode", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
    { id: "me4", questionName: "Kth Largest Element in an Array", difficulty: "Medium", category: "Heap/Priority Queue", platform: "LeetCode", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
    { id: "me5", questionName: "Valid Palindrome II", difficulty: "Easy", category: "Two Pointers/Strings", platform: "LeetCode", url: "https://leetcode.com/problems/valid-palindrome-ii/" },
    { id: "me6", questionName: "Range Sum of BST", difficulty: "Easy", category: "Trees/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/range-sum-of-bst/" },
    { id: "me7", questionName: "Binary Tree Right Side View", difficulty: "Medium", category: "Trees/BFS", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-right-side-view/" },
    { id: "me8", questionName: "Simplify Path", difficulty: "Medium", category: "Stacks", platform: "LeetCode", url: "https://leetcode.com/problems/simplify-path/" },
    { id: "me9", questionName: "Vertical Order Traversal of a Binary Tree", difficulty: "Hard", category: "Trees/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/" },
    { id: "me10", questionName: "Account Merge", difficulty: "Medium", category: "Disjoint Set/Union Find", platform: "LeetCode", url: "https://leetcode.com/problems/accounts-merge/" },
    { id: "me11", questionName: "Exclusive Time of Functions", difficulty: "Medium", category: "Stacks", platform: "LeetCode", url: "https://leetcode.com/problems/exclusive-time-of-functions/" },
    { id: "me12", questionName: "Alien Dictionary", difficulty: "Hard", category: "Graphs/Topological Sort", platform: "LeetCode", url: "https://leetcode.com/problems/alien-dictionary/" },
    { id: "me13", questionName: "Minimum Remove to Make Valid Parentheses", difficulty: "Medium", category: "Stacks/Strings", platform: "LeetCode", url: "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/" },
    { id: "me14", questionName: "Dot Product of Two Sparse Vectors", difficulty: "Medium", category: "Design/Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/dot-product-of-two-sparse-vectors/" },
    { id: "me15", questionName: "Leftmost Column with at Least a One", difficulty: "Medium", category: "Binary Search/Interactive", platform: "LeetCode", url: "https://leetcode.com/problems/leftmost-column-with-at-least-a-one/" },
    { id: "me16", questionName: "Convert Binary Search Tree to Sorted Doubly Linked List", difficulty: "Medium", category: "Trees/DFS", platform: "LeetCode", url: "https://leetcode.com/problems/convert-binary-search-tree-to-sorted-doubly-linked-list/" },
    { id: "me17", questionName: "Regular Expression Matching", difficulty: "Hard", category: "Dynamic Programming", platform: "LeetCode", url: "https://leetcode.com/problems/regular-expression-matching/" },
    { id: "me18", questionName: "Next Greater Element II", difficulty: "Medium", category: "Stacks", platform: "LeetCode", url: "https://leetcode.com/problems/next-greater-element-ii/" },
    { id: "me19", questionName: "Interval List Intersections", difficulty: "Medium", category: "Two Pointers/Intervals", platform: "LeetCode", url: "https://leetcode.com/problems/interval-list-intersections/" },
    { id: "me20", questionName: "Custom Sort String", difficulty: "Medium", category: "Strings/Sorting", platform: "LeetCode", url: "https://leetcode.com/problems/custom-sort-string/" }
  ],
  tcs: [
    { id: "tc1", questionName: "Chocolate Distribution Problem", difficulty: "Easy", category: "Arrays/Greedy", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/chocolate-distribution-problem/" },
    { id: "tc2", questionName: "NQT Prime Numbers Challenge", difficulty: "Easy", category: "Math Algorithms", platform: "HackerRank", url: "https://www.hackerrank.com/domains/algorithms" },
    { id: "tc3", questionName: "Valid Anagram String", difficulty: "Easy", category: "Strings/Hash Table", platform: "LeetCode", url: "https://leetcode.com/problems/valid-anagram/" }
  ],
  infosys: [
    { id: "in1", questionName: "Unique Paths Grid Obstacle", difficulty: "Medium", category: "Dynamic Programming", platform: "LeetCode", url: "https://leetcode.com/problems/unique-paths-ii/" },
    { id: "in2", questionName: "Power of Two Checker", difficulty: "Easy", category: "Bit Manipulation", platform: "LeetCode", url: "https://leetcode.com/problems/power-of-two/" },
    { id: "in3", questionName: "Infosys Infinite String Validator", difficulty: "Easy", category: "Strings", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/check-string-substring-another/" }
  ],
  wipro: [
    { id: "wi1", questionName: "Wipro Array Wave Matrix", difficulty: "Medium", category: "Matrices/Arrays", platform: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/sort-an-array-in-wave-form-2/" },
    { id: "wi2", questionName: "Single Number Registry", difficulty: "Easy", category: "Bitwise Operations", platform: "LeetCode", url: "https://leetcode.com/problems/single-number/" },
    { id: "wi3", questionName: "Find Peak Element", difficulty: "Medium", category: "Binary Search", platform: "LeetCode", url: "https://leetcode.com/problems/find-peak-element/" }
  ],
  cognizant: [
    { id: "co1", questionName: "Climbing Stairs Metric", difficulty: "Easy", category: "Dynamic Programming", platform: "LeetCode", url: "https://leetcode.com/problems/climbing-stairs/" },
    { id: "co2", questionName: "Majority Element Finder", difficulty: "Easy", category: "Sorting/Hash Table", platform: "LeetCode", url: "https://leetcode.com/problems/majority-element/" },
    { id: "co3", questionName: "Detect Loop inside Linked List", difficulty: "Medium", category: "Linked Lists", platform: "LeetCode", url: "https://leetcode.com/problems/linked-list-cycle/" }
  ],
  hcl: [
    { id: "hc1", questionName: "Merge Intervals Overlap Tracker", difficulty: "Medium", category: "Schedules/Overlaps", platform: "LeetCode", url: "https://leetcode.com/problems/merge-intervals/" },
    { id: "hc2", questionName: "Linked List Delete Node Pointer", difficulty: "Easy", category: "Linked Lists", platform: "LeetCode", url: "https://leetcode.com/problems/delete-node-in-a-linked-list/" },
    { id: "hc3", questionName: "Power Set Generator", difficulty: "Medium", category: "Recursion/Backtracking", platform: "LeetCode", url: "https://leetcode.com/problems/subsets/" }
  ],
  accenture: [
    { id: "ac1", questionName: "Best Time to Buy and Sell Stock", difficulty: "Easy", category: "Greedy/Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
    { id: "ac2", questionName: "Find Pivot Index", difficulty: "Easy", category: "Prefix Sum", platform: "LeetCode", url: "https://leetcode.com/problems/find-pivot-index/" },
    { id: "ac3", questionName: "Accenture Network Connection Validator", difficulty: "Medium", category: "Disjoint Set/Graphs", platform: "LeetCode", url: "https://leetcode.com/problems/number-of-provinces/" }
  ],
  ltimindtree: [
    { id: "lt1", questionName: "Search in Rotated Sorted Array", difficulty: "Medium", category: "Binary Search", platform: "LeetCode", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
    { id: "lt2", questionName: "Valid Palindrome Verification", difficulty: "Easy", category: "Strings/Two Pointers", platform: "LeetCode", url: "https://leetcode.com/problems/valid-palindrome/" },
    { id: "lt3", questionName: "Find Duplicates in Array", difficulty: "Medium", category: "Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/find-all-duplicates-in-an-array/" }
  ],
  ibm: [
    { id: "ib1", questionName: "Implement Trie (Prefix Tree)", difficulty: "Medium", category: "Trie/Data Structure Design", platform: "LeetCode", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" },
    { id: "ib2", questionName: "Roman to Integer Converter", difficulty: "Easy", category: "Hash Table/Strings", platform: "LeetCode", url: "https://leetcode.com/problems/roman-to-integer/" },
    { id: "ib3", questionName: "Product of Array Except Self", difficulty: "Medium", category: "Arrays/Prefix Product", platform: "LeetCode", url: "https://leetcode.com/problems/product-of-array-except-self/" }
  ],
  oracle: [
    { id: "or1", questionName: "Top K Frequent Elements", difficulty: "Medium", category: "Heaps/Priority Queues", platform: "LeetCode", url: "https://leetcode.com/problems/top-k-frequent-elements/" },
    { id: "or2", questionName: "Binary Tree Level Order Traversal", difficulty: "Medium", category: "Trees", platform: "LeetCode", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
    { id: "or3", questionName: "Gas Station Circular Tour Optimization", difficulty: "Medium", category: "Greedy/Arrays", platform: "LeetCode", url: "https://leetcode.com/problems/gas-station/" }
  ],
  "tech mahindra": [
    { id: "tm1", questionName: "Rotate Array Shift Left/Right", difficulty: "Medium", category: "Arrays/Deconstruction", platform: "LeetCode", url: "https://leetcode.com/problems/rotate-array/" },
    { id: "tm2", questionName: "Valid Sudoku Block Checker", difficulty: "Medium", category: "Grid/Hashing", platform: "LeetCode", url: "https://leetcode.com/problems/valid-sudoku/" },
    { id: "tm3", questionName: "Word Search Grid Solver", difficulty: "Medium", category: "Backtracking", platform: "LeetCode", url: "https://leetcode.com/problems/word-search/" }
  ],
  capgemini: [
    { id: "cg1", questionName: "Kth Largest Element in an Array", difficulty: "Medium", category: "Heap/Priority Queue", platform: "LeetCode", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
    { id: "cg2", questionName: "Missing Number Selector", difficulty: "Easy", category: "Bit Manipulation", platform: "LeetCode", url: "https://leetcode.com/problems/missing-number/" },
    { id: "cg3", questionName: "Longest Common Prefix Finder", difficulty: "Easy", category: "Strings", platform: "LeetCode", url: "https://leetcode.com/problems/longest-common-prefix/" }
  ]
};

// Custom Portfolio Data Structure for Credential-bound Storage Persistence
interface CustomPortfolioData {
  fullName: string;
  collegeName: string;
  degree: string;
  gitHubUrl: string;
  linkedInUrl: string;
  avatarChoice: string;
  avatarUrl?: string;
  trainingTitle: string;
  trainingCompany: string;
  trainingDuration: string;
  trainingDescription: string;
}

export default function FresherDashboard({ 
  onboardingData, 
  onReset,
  globalTickets,
  setGlobalTickets
}: FresherDashboardProps) {
  const { auth, fresherData } = onboardingData;

  // Load custom portfolio data bound directly to specific user email ID from Firestore
  const [portfolioData, setPortfolioData] = useState<CustomPortfolioData | null>(null);

  // --- COMPONENT ARCHITECTURE & VARIABLES MATRIX ---
  const [userName, setUserName] = useState<string>(auth?.usernameOrEmail?.split('@')[0] || "User Node");

  // Keep Firestore fully in sync on mount / user change
  useEffect(() => {
    if (!auth?.usernameOrEmail) return;

    let active = true;

    async function loadFresherPortfolio() {
      try {
        const customPort = await getCustomPortfolioData(auth.usernameOrEmail, 'fresher');
        if (!active) return;

        if (customPort) {
          setPortfolioData(customPort);
          if (customPort.fullName) {
            setUserName(customPort.fullName);
            setEditedNameInput(customPort.fullName);
          }
        } else {
          // Fallback to localStorage and sync it
          const saved = localStorage.getItem(`fresher_portfolio_data_${auth?.usernameOrEmail}`);
          if (saved) {
            try {
              const parsed = JSON.parse(saved);
              setPortfolioData(parsed);
              if (parsed.fullName) {
                setUserName(parsed.fullName);
                setEditedNameInput(parsed.fullName);
              }
              await saveCustomPortfolioData(auth.usernameOrEmail, 'fresher', parsed);
            } catch (err) {}
          }
        }
      } catch (err) {
        console.error("Failed to load fresher portfolio from Firestore:", err);
      }
    }

    loadFresherPortfolio();

    return () => {
      active = false;
    };
  }, [auth?.usernameOrEmail]);

  const [selectedDomain, setSelectedDomain] = useState<string>("Frontend Development");
  const [activeCompany, setActiveCompany] = useState<string>("Google");

  // Local master states
  const [activeTab, setActiveTab] = useState<'prep_hub' | 'portfolio'>('prep_hub');
  const [readinessScore, setReadinessScore] = useState<number>(55);

  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [editedNameInput, setEditedNameInput] = useState<string>(userName);
  const [isArchGridOpen, setIsArchGridOpen] = useState<boolean>(false);

  // Shared Mentorship Ticket states
  const [requestTitle, setRequestTitle] = useState('');
  const [requestDesc, setRequestDesc] = useState('');
  const [requestAlignment, setRequestAlignment] = useState('Data Structures & Algorithms');
  const [requestBounty, setRequestBounty] = useState(2000);

  // Submit dynamic ticket session
  const handleSubmitMentorshipTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestTitle.trim() || !requestDesc.trim()) return;

    const generatedId = `ticket-${Date.now()}`;
    const newTicket = {
      id: generatedId,
      fresherName: formName || userName || auth?.usernameOrEmail.split('@')[0] || 'Fresher Developer',
      problem: requestDesc,
      title: requestTitle,
      category: requestAlignment,
      bounty: requestBounty,
      email: auth?.usernameOrEmail || 'fresher@careerai.net',
      status: 'pending',
      creator: auth?.usernameOrEmail || 'fresher@careerai.net',
    };

    try {
      await supabase
        .from('mentorship_tickets')
        .insert([newTicket]);

      // Trigger portfolio event tracking sync
      trackPortfolioEvent(
        auth?.usernameOrEmail || 'guest@example.com',
        'mentorship',
        `Mentorship requested: ${requestTitle}`,
        `Submitted ticket for senior assistance in ${requestAlignment}: "${requestDesc}" (Offered Bounty: ₹${requestBounty})`
      );

      // Reset fields
      setRequestTitle('');
      setRequestDesc('');
    } catch (error) {
      console.error("Supabase error creating mentorship ticket:", error);
    }
  };

  // Form input elements
  const [formName, setFormName] = useState(portfolioData?.fullName || userName || '');
  const [formCollege, setFormCollege] = useState(portfolioData?.collegeName || '');
  const [formDegree, setFormDegree] = useState(portfolioData?.degree || '');
  const [formGitHub, setFormGitHub] = useState(portfolioData?.gitHubUrl || '');
  const [formLinkedIn, setFormLinkedIn] = useState(portfolioData?.linkedInUrl || '');
  const [formAvatarChoice, setFormAvatarChoice] = useState(portfolioData?.avatarChoice || 'code_pilot');
  const [formAvatarUrl, setFormAvatarUrl] = useState(portfolioData?.avatarUrl || '');
  const [formTrainingTitle, setFormTrainingTitle] = useState(portfolioData?.trainingTitle || '');
  const [formTrainingCompany, setFormTrainingCompany] = useState(portfolioData?.trainingCompany || '');
  const [formTrainingDuration, setFormTrainingDuration] = useState(portfolioData?.trainingDuration || '');
  const [formTrainingDescription, setFormTrainingDescription] = useState(portfolioData?.trainingDescription || '');

  // Keep form inputs prefilled if portfolio data changes
  useEffect(() => {
    if (portfolioData) {
      setFormName(portfolioData.fullName);
      setFormCollege(portfolioData.collegeName);
      setFormDegree(portfolioData.degree);
      setFormGitHub(portfolioData.gitHubUrl);
      setFormLinkedIn(portfolioData.linkedInUrl);
      setFormAvatarChoice(portfolioData.avatarChoice);
      setFormAvatarUrl(portfolioData.avatarUrl || '');
      setFormTrainingTitle(portfolioData.trainingTitle);
      setFormTrainingCompany(portfolioData.trainingCompany);
      setFormTrainingDuration(portfolioData.trainingDuration);
      setFormTrainingDescription(portfolioData.trainingDescription);
    }
  }, [portfolioData]);

  // --- MODULE 1: SKILL GAPS ENGINES (DOMAIN LOCKED) ---
  const initialSkillGaps: Record<string, SkillGap[]> = {
    "Frontend Development": [
      { 
        id: "tailwind", 
        name: "Tailwind Optimization", 
        description: "Prune unused CSS utilities, configure custom layer scopes, and align component selectors to modern responsive grids.", 
        bridged: false, 
        complexity: "Medium",
        syllabus: "1. Understanding CSS purge bounds\n2. Extracting modular utilities to @utility directives\n3. Utilizing modern nesting overlays inside Tailwind v4 specs.",
        codeSnippet: `@utility custom-glow {\n  box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);\n  border-color: rgba(99, 102, 241, 0.6);\n}`,
        quizQuestion: "What is the primary way to specify a reusable layout utility block inside modern CSS stylesheets using Tailwind?",
        quizOptions: ["A) Using the @utility directive with standard CSS", "B) Using high-contrast inline styling matrices in JS"],
        correctOptionIndex: 0
      },
      { 
        id: "nextjs", 
        name: "Next.js SSR Basics", 
        description: "Configure static/dynamic render boundaries and manage hydration streams across client-server lines.", 
        bridged: false, 
        complexity: "Hard",
        syllabus: "1. Configuring Server Side Rendering (SSR) streams\n2. Troubleshooting React hydration bugs\n3. Routing parallel network requests in asynchronous layouts.",
        codeSnippet: `// Server action module\nexport async function fetchMetrics() {\n  const response = await fetch('https://api.system/feed');\n  return response.json();\n}`,
        quizQuestion: "Which component render location executes by default inside App Router configurations of modern NextJS?",
        quizOptions: ["A) Server Components (Zero Client-Side JS impact)", "B) Client Components (Rich Browser Event Hook bound)"],
        correctOptionIndex: 0
      },
      { 
        id: "tsstrict", 
        name: "TypeScript Strict Models", 
        description: "Remove permissive type casting overlays and configure exhaustive algebraic data checks.", 
        bridged: false, 
        complexity: "Medium",
        syllabus: "1. Eradicating 'any' structures using 'unknown' boundaries\n2. Declaring exhaustive discriminant union parameters\n3. Typing asynchronous event payloads.",
        codeSnippet: `type Action = \n  | { type: 'BOOT_SIMULATOR'; ticks: number }\n  | { type: 'HALT_SIMULATOR' };`,
        quizQuestion: "Which type system flag in tsconfig forces implicit type declarations to crash the builds on compile iterations?",
        quizOptions: ["A) \"noImplicitAny\": true", "B) \"allowJs\": true"],
        correctOptionIndex: 0
      },
      { 
        id: "state", 
        name: "State Orchestration", 
        description: "Master React context, custom hooks, and state-memoization to avoid infinite re-renders.", 
        bridged: false, 
        complexity: "Easy",
        syllabus: "1. Stabilizing callback handlers with useCallback\n2. Orchestrating client-only state storage nodes\n3. Crafting clean dependency arrays.",
        codeSnippet: `const handler = useCallback(() => {\n  setCount((prev) => prev + 1);\n}, []);`,
        quizQuestion: "Which React hook is explicitly geared to memoize computed calculations across render passes?",
        quizOptions: ["A) useMemo", "B) useEffect"],
        correctOptionIndex: 0
      }
    ],
    "DevOps & Cloud Engineering": [
      { 
        id: "docker", 
        name: "Docker Containerization", 
        description: "Synthesize multi-stage build files, optimize image size, and control layered build-cache keys.", 
        bridged: false, 
        complexity: "Medium",
        syllabus: "1. Compiling clean dist files via scratch containers\n2. Locking user permissions outside high-privilege roots\n3. Controlling system runtime layers.",
        codeSnippet: `FROM node:22-alpine AS builder\nWORKDIR /app\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html`,
        quizQuestion: "What is the primary benefit of designing Docker assets with a multi-stage compilation flow?",
        quizOptions: ["A) It aggressively limits final image sizes by leaving build tools behind", "B) It allows containerized applications to directly write to host registries"],
        correctOptionIndex: 0
      },
      { 
        id: "k8s", 
        name: "Kubernetes Native Pods", 
        description: "Synthesize automated horizontal autoscaling configurations and custom liveness hooks.", 
        bridged: false, 
        complexity: "Hard",
        syllabus: "1. Writing self-healing liveness probes\n2. Calibrating CPU allocation boundaries\n3. Designing NodePorts vs LoadBalancer routing rules.",
        codeSnippet: `livenessProbe:\n  httpGet:\n    path: /api/health\n    port: 3000\n  initialDelaySeconds: 15\n  periodSeconds: 20`,
        quizQuestion: "Which Kubernetes spec setting evaluates if an active running container in a pod has locked up and must be destroyed?",
        quizOptions: ["A) livenessProbe", "B) readinessProbe"],
        correctOptionIndex: 0
      },
      { 
        id: "cicd", 
        name: "CI/CD Pipeline Security", 
        description: "Build robust test workflows to block continuous integration deployments upon structural failures.", 
        bridged: false, 
        complexity: "Hard",
        syllabus: "1. Integrating ESLint checks inside active commits\n2. Preventing secret keys from showing in GitHub files\n3. Running non-blocking pipeline parallel tracks.",
        codeSnippet: `jobs:\n  audit:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm install && npm run lint`,
        quizQuestion: "Where should API keys and secret keys be declared and injected for deployment pipelines?",
        quizOptions: ["A) In custom system secret stores injected dynamically at runtime", "B) Hardcoded directly within public repository index files for quick resolution"],
        correctOptionIndex: 0
      },
      { 
        id: "terraform", 
        name: "Terraform Multi-Cloud", 
        description: "Compose modular infrastructure resources using declarative state-controlled blocks.", 
        bridged: false, 
        complexity: "Medium",
        syllabus: "1. Locking shared state databases with Cloud storage\n2. Customizing variable inputs for development/staging targets\n3. Inspecting structural changes with terraform plan.",
        codeSnippet: `resource "google_compute_instance" "vm" {\n  name         = "career-ai-node"\n  machine_type = "e2-micro"\n  zone         = "us-central1-a"\n}`,
        quizQuestion: "Which Terraform lifecycle command previews the actual cloud resource infrastructure mutations before they execute?",
        quizOptions: ["A) terraform plan", "B) terraform apply"],
        correctOptionIndex: 0
      }
    ],
    "AI / Data Science Agentic Systems": [
      { 
        id: "numpy", 
        name: "Python Matrix Computations", 
        description: "Vectorize operations on dimensional arrays to accelerate neural processing passes.", 
        bridged: false, 
        complexity: "Medium",
        syllabus: "1. Writing broadcasting matrices instead of loops\n2. Computing dot products of high-dimensional vectors\n3. Reshaping tensors across neural pathways.",
        codeSnippet: `import numpy as np\nA = np.random.randn(3, 5)\nB = np.random.randn(5, 2)\nC = np.dot(A, B) # matrix multiplication`,
        quizQuestion: "Why is vectorization vastly preferred over standard loops when managing neural mathematical layers?",
        quizOptions: ["A) It harnesses parallel SIMD hardware processing to increase throughput", "B) It allows computers to bypass raw float allocations entirely"],
        correctOptionIndex: 0
      },
      { 
        id: "pytorch", 
        name: "PyTorch Model Fine-Tuning", 
        description: "Adapt pre-trained parameters on specialized proprietary domain corpora safely.", 
        bridged: false, 
        complexity: "Hard",
        syllabus: "1. Freezing base layers to limit hardware strain\n2. Calculating optimal parameter adapter sizes (LoRA specs)\n3. Recording cross-entropy loss trajectories.",
        codeSnippet: `for param in model.base_layers.parameters():\n    param.requires_grad = False # Freeze layers\n\noutputs = model(inputs)\nloss = criterion(outputs, labels)`,
        quizQuestion: "What is the primary action taken during parameter-efficient fine-tuning (PEFT/LoRA) to limit model decay?",
        quizOptions: ["A) Freezing base neural weights and training small auxiliary adapter systems", "B) Retraining all billions of neural weights completely from scratch"],
        correctOptionIndex: 0
      },
      { 
        id: "vectordb", 
        name: "Vector DB Embeddings", 
        description: "Generate spatial indices and score retrieval vectors via spatial cosine distances.", 
        bridged: false, 
        complexity: "Medium",
        syllabus: "1. Populating spatial embeddings with lightweight models\n2. Configuring indexing algorithms like HNSW\n3. Resolving lexical vs semantic overlaps.",
        codeSnippet: `const index = pc.Index("system-records");\nawait index.upsert([\n  { id: "node-1", values: [0.12, -0.45, 0.89], metadata: { text: "Resume node" } }\n]);`,
        quizQuestion: "Which spatial mathematical metric represents the angular divergence between two embedding matrices?",
        quizOptions: ["A) Cosine Similarity", "B) Euclidean Distance Vector Scaling"],
        correctOptionIndex: 0
      },
      { 
        id: "rag", 
        name: "RAG Prompt Evaluation", 
        description: "Audit agent responses for factual accuracy, ground inputs, and minimize hallucinations.", 
        bridged: false, 
        complexity: "Hard",
        syllabus: "1. Integrating grounded search contexts inside model inputs\n2. Validating semantic similarity score barriers\n3. Formatting strict instructions to prevent prompt injections.",
        codeSnippet: `const prompt = \`Use only this documentation block to answer: \${doc}\\nContext: \${query}\`;`,
        quizQuestion: "What core architecture enables an LLM model to fetch real business documentation without retraining neural coordinates?",
        quizOptions: ["A) Retrieval Augmented Generation (RAG)", "B) Recursive Fine Tuning (RFT)"],
        correctOptionIndex: 0
      }
    ]
  };

  const [skillGapsMap, setSkillGapsMap] = useState<Record<string, SkillGap[]>>(initialSkillGaps);
  const currentSkillGaps = skillGapsMap[selectedDomain] || [];

  // Interactive gaps modal
  const [bridgingSkill, setBridgingSkill] = useState<SkillGap | null>(null);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizIsCorrect, setQuizIsCorrect] = useState<boolean | null>(null);

  // --- MODULE 2 STATE (Placement Suite & Company DSA Checklist) ---
  const [questionStatuses, setQuestionStatuses] = useState<Record<string, QuestionStatus>>({});
  const [registeredHacks, setRegisteredHacks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(`fresher_registered_hacks_${auth?.usernameOrEmail}`);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const handleRegisterHackathon = (hackId: string, hackTitle: string, organizer: string) => {
    setRegisteredHacks((prev) => {
      const updated = { ...prev, [hackId]: true };
      localStorage.setItem(`fresher_registered_hacks_${auth?.usernameOrEmail}`, JSON.stringify(updated));
      return updated;
    });

    trackPortfolioEvent(
      auth?.usernameOrEmail || 'guest@example.com',
      'hackathon',
      `Registered Hackathon: ${hackTitle}`,
      `Entry confirmed for rapid innovation sprint hosted by ${organizer}`
    );
  };

  const activeQuestions = dsaData[activeCompany.toLowerCase()] || [];
  const solvedCountInCompany = activeQuestions.filter(q => questionStatuses[q.id] === 'Solved').length;

  // Dynamic automatic calculation effect for Job Readiness Score matching target role selection
  useEffect(() => {
    let base = 48; // Baseline capability score
    
    // 1. Bridged skill gaps weighting
    const gaps = skillGapsMap[selectedDomain] || [];
    const totalGapsCount = gaps.length;
    if (totalGapsCount > 0) {
      const bridgedCount = gaps.filter(g => g.bridged).length;
      const progressRatio = bridgedCount / totalGapsCount;
      base += Math.round(progressRatio * 35); // Max +35% weighted impact
    }
    
    // 2. Compeleted DSA questions weighting
    const solvedCount = activeQuestions.filter(q => questionStatuses[q.id] === 'Solved').length;
    base += Math.min(12, solvedCount * 2); // Max +12% weighted impact
    
    // 3. Registered active hackathons influence
    const registeredCount = Object.values(registeredHacks).filter(Boolean).length;
    base += Math.min(10, registeredCount * 5); // Max +10% weighted impact
    
    setReadinessScore(Math.min(100, base));
  }, [selectedDomain, skillGapsMap, activeQuestions, questionStatuses, registeredHacks, activeCompany]);

  // Toggle/Cycle Question status beautifully
  const cycleQuestionStatus = (questionId: string) => {
    setQuestionStatuses((prev) => {
      const current = prev[questionId] || 'Unattempted';
      let next: QuestionStatus = 'Unattempted';
      if (current === 'Unattempted') next = 'In Progress';
      else if (current === 'In Progress') next = 'Solved';
      else next = 'Unattempted';

      // Dynamically influence Role Readiness Score
      if (next === 'Solved') {
        setReadinessScore(score => Math.min(100, score + 1));
        
        // Track solved questions automatically under portfolio credentials
        const questionObj = activeQuestions.find(q => q.id === questionId);
        if (questionObj) {
          trackPortfolioEvent(
            auth?.usernameOrEmail || 'guest@example.com',
            'dsa',
            `Solved: ${questionObj.questionName} [${activeCompany}]`,
            `Completed corporate drill on ${questionObj.platform} (${questionObj.difficulty} Difficulty)`
          );
        }
      } else if (current === 'Solved') {
        setReadinessScore(score => Math.max(10, score - 1));
      }

      return {
        ...prev,
        [questionId]: next
      };
    });
  };

  // --- MODULE 3 STATE (Domain Locked Global Streams) ---
  const opportunitiesData: Record<string, { hackathons: Hackathon[], internships: Internship[] }> = {
    "Frontend Development": {
      hackathons: [
        { id: "fh1", title: "React UI/UX Innovation Sprint", organizer: "Vercel Hub Labs", date: "June 12-14, 2026", countdown: "15d 3h left", url: "https://devpost.com", description: "Design a state-driven responsive matrix dashboard leveraging CSS optimization tools and sub-millisecond route transitions." },
        { id: "fh2", title: "Next-Gen Web Performance Cup", organizer: "Netlify Core", date: "June 25-28, 2026", countdown: "28d 1h left", url: "https://unstop.com", description: "Optimize bundle sizing ratios, evaluate dynamic chunk hydration, and achieve 100/100 Google Lighthouse diagnostics." },
        { id: "fh3", title: "Tailwind CSS Rapid Design Siege", organizer: "Tailwind Corporation", date: "July 02, 2026", countdown: "35d left", url: "https://devpost.com", description: "Assemble visually arresting user elements using exclusively modular Tailwind primitives under intense timeline constraints." },
        { id: "fh4", title: "Decentralized Frontend Arena", organizer: "Ethereum Foundation", date: "July 18, 2026", countdown: "50d left", url: "https://unstop.com", description: "Integrate Web3 provider systems, state observers, and real-time transaction visualizers under pristine glassmorphic design rules." },
        { id: "fh5", title: "Chrome Extension AI Integration", organizer: "Google Dev Group", date: "August 05, 2026", countdown: "68d left", url: "https://devpost.com", description: "Synthesize micro-UIs in high-confinement web sandbox tabs using agent model prompts and chrome browser context events." }
      ],
      internships: [
        { id: "fi1", title: "UI Engineering Intern", company: "Infosys Base Node", salary: "₹35,000 / Month", location: "Remote", tags: ["React", "CSS Variables", "TypeScript"], url: "https://www.infosys.com/careers/" },
        { id: "fi2", title: "Junior Frontend Engineer", company: "Wipro Platform Services", salary: "₹42,000 / Month", location: "Bengaluru (Hybrid)", tags: ["Vite", "Tailwind", "State Managers"], url: "https://careers.wipro.com/careers-home" },
        { id: "fi3", title: "Junior Frontend Developer", company: "TCS Enterprise Hub", salary: "₹30,000 / Month", location: "Mumbai (In-office)", tags: ["Next.js", "Jest Tests", "Tailwind"], url: "https://nextstep.tcs.com/campus/" },
        { id: "fi4", title: "UI Developer Intern", company: "Cognizant Core", salary: "₹38,000 / Month", location: "Chennai (Hybrid)", tags: ["Three.js", "Animations", "Tailwind"], url: "https://careers.cognizant.com/global/en" }
      ]
    },
    "DevOps & Cloud Engineering": {
      hackathons: [
        { id: "dh1", title: "AWS Serverless Resiliency Challenge", organizer: "AWS Tech Grid", date: "June 10-12, 2026", countdown: "13d left", url: "https://devpost.com", description: "Design cloud native databases, fault-tolerant cold storage proxies, and failover endpoints across multiple geographical zones." },
        { id: "dh2", title: "Kubernetes Microservice Siege", organizer: "ChaosNative Hub", date: "June 28-30, 2026", countdown: "30d left", url: "https://unstop.com", description: "Stress-test pod orchestrations by simulating random master nodes crashing and measuring recovery convergence rates." },
        { id: "dh3", title: "Cloud-Native Infrastructure Cup", organizer: "HashiCorp Global", date: "July 15, 2026", countdown: "48d left", url: "https://devpost.com", description: "Assemble robust Terraform blueprint parameters to model dynamic networks under strict security policy constraints." },
        { id: "dh4", title: "CI/CD Pipeline Security Defcon", organizer: "GitLab Security Base", date: "July 22, 2026", countdown: "55d left", url: "https://unstop.com", description: "Inject security scanning automation scripts to audit and reject commits carrying plain API keys or structural vulnerabilities." },
        { id: "dh5", title: "Dockerized Architecture Sprint", organizer: "Docker Hub Base", date: "August 12, 2026", countdown: "75d left", url: "https://devpost.com", description: "Benchmark layered cache behaviors of Alpine, Scratch, and Deb-Slim bases to achieve speed improvements." }
      ],
      internships: [
        { id: "di1", title: "Infrastructure Operations Associate", company: "TCS Edge Matrix", salary: "₹30,000 / Month", location: "Bengaluru (In-office)", tags: ["Linux", "AWS", "Bash Scopes"], url: "https://nextstep.tcs.com/campus/" },
        { id: "di2", title: "Platform Assurance Intern", company: "Cognizant Cloud", salary: "₹38,000 / Month", location: "Hyderabad (Hybrid)", tags: ["Docker", "Grafana", "IAM Scopes"], url: "https://careers.cognizant.com/global/en" },
        { id: "di3", title: "Cloud Network Intern", company: "Wipro Infra", salary: "₹32,000 / Month", location: "Remote", tags: ["Kubernetes", "YAML", "Terraform"], url: "https://careers.wipro.com/careers-home" },
        { id: "di4", title: "Automation Pipeline Intern", company: "Infosys Automation", salary: "₹34,000 / Month", location: "Pune (In-office)", tags: ["GitLab CI", "Ansible", "Python"], url: "https://www.infosys.com/careers/" }
      ]
    },
    "AI / Data Science Agentic Systems": {
      hackathons: [
        { id: "ah1", title: "Gemini Agentic Multimodal Hackathon", organizer: "Google AI Studio", date: "June 12-14, 2026", countdown: "15d left", url: "https://devpost.com", description: "Build state-authoritative multi-agent models utilizing the high-speed @google/genai SDK to parse concurrent video, audio, and network streams." },
        { id: "ah2", title: "Neural Architecture Fine-Tuning", organizer: "PyTorch Foundation", date: "June 26-28, 2026", countdown: "29d left", url: "https://unstop.com", description: "Design dynamic parameter pruning vectors and test cross-entropy metrics across fine-tuned specialized models." },
        { id: "ah3", title: "Vector DB Spatial Embedding Cup", organizer: "Pinecone Systems", date: "July 08, 2026", countdown: "40d left", url: "https://devpost.com", description: "Optimize structural retrieval speeds from indices using custom multi-dimensional similarity mapping algorithms." },
        { id: "ah4", title: "RAG Orchestration & Prompt Fortification", organizer: "LangChain AI", date: "July 20, 2026", countdown: "53d left", url: "https://unstop.com", description: "Shield prompt structures from malicious injections while sustaining exact document contextual alignment ratios." },
        { id: "ah5", title: "Large Multimodal Generative Agent Cup", organizer: "Hugging Face Group", date: "August 18, 2026", countdown: "80d left", url: "https://devpost.com", description: "Assemble conversational agent models that can inspect system code paths and output self-healing execution scripts." }
      ],
      internships: [
        { id: "ai1", title: "Agentic Flow Research Intern", company: "OpenAI Sandbox Labs", salary: "₹75,000 / Month", location: "Remote", tags: ["Python", "PyTorch", "Transformers"], url: "https://openai.com/careers/" },
        { id: "ai2", title: "Data Ingestion Engineer (Intern)", company: "Turing Systems", salary: "₹45,000 / Month", location: "Bengaluru (In-office)", tags: ["Pandas", "Pinecone", "NumPy"], url: "https://www.turing.com/jobs" },
        { id: "ai3", title: "NLP Model Training Intern", company: "Infosys AI Matrix", salary: "₹32,000 / Month", location: "Pune (Hybrid)", tags: ["Sentence-Transformers", "RAG", "SQL"], url: "https://www.infosys.com/careers/" },
        { id: "ai4", title: "AI Analytics Intern", company: "Wipro Cognitive", salary: "₹30,000 / Month", location: "Chennai (In-office)", tags: ["Jupyter", "Matplotlib", "API Proxies"], url: "https://careers.wipro.com/careers-home" }
      ]
    }
  };

  const currentOpportunities = opportunitiesData[selectedDomain] || opportunitiesData["Frontend Development"];
  const [appliedInternships, setAppliedInternships] = useState<Record<string, boolean>>({});

  const handleApplyInternship = (id: string) => {
    setAppliedInternships(prev => ({
      ...prev,
      [id]: true
    }));
  };

  // --- MODULE 4 STATE (Role Tailored Aptitude Practice Portal) ---
  const [timerSeconds, setTimerSeconds] = useState<number>(1800); // 30 mins
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [showExpiredModal, setShowExpiredModal] = useState<boolean>(false);
  const [questionsAnswered, setQuestionsAnswered] = useState<number>(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0); 
  const [selectedAptitudeOption, setSelectedAptitudeOption] = useState<number | null>(null);
  const [aptitudeScore, setAptitudeScore] = useState<number>(0);
  const [aptitudeSubmitted, setAptitudeSubmitted] = useState<boolean>(false);

  const aptitudePuzzles: Record<string, { question: string, options: string[], correctIndex: number, rationale: string }[]> = {
    "Frontend Development": [
      {
        question: "Consider this script executing in the browser context:\n\nsetTimeout(() => console.log('A'), 0);\nPromise.resolve().then(() => console.log('B'));\nconsole.log('C');\n\nChoose the exact character stream sequence that compiles inside the event loop console.",
        options: ["A) C -> B -> A", "B) A -> B -> C", "C) C -> A -> B", "D) B -> C -> A"],
        correctIndex: 0,
        rationale: "Synchronous blocks execute first (C), then Microtasks inside the Promise queue resolve (B), and lastly Macrotasks inside the web timer queue execute (A)."
      },
      {
        question: "A high-performance layout requires custom sizing calculation. Which layout property is forced to calculate constraints entirely client-side without using relative units?",
        options: ["A) window.innerWidth - constant (Dynamic Javascript trigger)", "B) Tailwind arbitrary CSS variables with relative viewport constraints", "C) Standard inline offset variables", "D) Raw flexbox constraints"],
        correctIndex: 0,
        rationale: "Javascript measurements force synchronous style calculations and layout thrashing (forced reflow) of the client elements."
      },
      {
        question: "Which option prevents standard CSS nesting blocks from bleeding constraints across isolated component lines of the DOM?",
        options: ["A) Encapsulating styling sheets inside Shadow DOM architectures", "B) Assigning absolute positioning coordinates to every child block", "C) Implementing pure inline absolute colors", "D) Disabling layout viewport scaling"],
        correctIndex: 0,
        rationale: "The Shadow DOM isolates CSS rules from bleeding, preventing styles in the outer document from overriding local rules."
      }
    ],
    "DevOps & Cloud Engineering": [
      {
        question: "Assess this IP Network parameter block: 10.0.0.0/22. What is the total quantity of usable host machine addresses that can align under this dynamic network mask?",
        options: ["A) 1022 Usable nodes (1024 total, minus network and broadcast addresses)", "B) 1024 Usable nodes completely", "C) 510 Usable nodes", "D) 254 Usable nodes"],
        correctIndex: 0,
        rationale: "A /22 netmask allocates 2^(32-22) = 1024 addresses, of which 1022 are assigning hosts safely, with 2 reserved."
      },
      {
        question: "A Kubernetes deployment fails with 'ErrImagePull'. Which pipeline asset parameter is the prime breaking point?",
        options: ["A) Secure credentials mapping or incorrect image tag declarations in yaml specs", "B) Insufficient container core space boundaries", "C) Wrong liveness Probe parameters", "D) API routing rule mismatches"],
        correctIndex: 0,
        rationale: "ErrImagePull is triggered when the cluster cannot resolve the asset reference or lacks login authorization tokens to look up the private registry."
      },
      {
        question: "Which mechanism allows secure IAM users to assume short-lived temporary roles rather than storing long-lived plain keys on local systems?",
        options: ["A) STS (Security Token Service) AssumeRole credentials", "B) Hardcoded root profiles inside configurations", "C) Exposing SSH keys via environment variables", "D) Mounting cloud disks directly to development systems"],
        correctIndex: 0,
        rationale: "STS creates short-lived credentials that naturally expire, eliminating key leak liabilities."
      }
    ],
    "AI / Data Science Agentic Systems": [
      {
        question: "A training tensor carries the shape [128, 4, 32]. We wish to flatten the matrix to run spatial computations over a shape of [128, 128]. Choose the exact PyTorch directive.",
        options: ["A) tensor.view(128, 128)", "B) tensor.reshape(16384, 1)", "C) tensor.transpose(1, 2)", "D) tensor.squeeze()"],
        correctIndex: 0,
        rationale: "The view() directive reshapes a contiguous tensor dimension array, where 4 * 32 matches the 128 final width limit safely."
      },
      {
        question: "Which loss evaluation metric is strictly calibrated to score the semantic alignment between two matrix coordinates derived from a Vector Index?",
        options: ["A) Cosine Similarity angle matching", "B) Mean Absolute Error boundaries", "C) Mean Squared Error parameters", "D) categorical cross-entropy margins"],
        correctIndex: 0,
        rationale: "Cosine similarity measures the cosine of the angle between two multi-dimensional vectors, evaluating pure semantic direction regardless of magnitude."
      },
      {
        question: "When configuring a Retrieval-Augmented Generation (RAG) system, what is the primary risk of using chunks that are too large?",
        options: ["A) Hallucinations increase due to dilution of dense target patterns in noisy contexts", "B) Embedding speeds increase exponentially", "C) Vector databases reject the records", "D) Loss gradients converge too rapidly"],
        correctIndex: 0,
        rationale: "Excessive context size introduces noisy data which dilutes the target vector alignment patterns, leading to degraded model accuracy."
      }
    ]
  };

  const currentAptitudePuzzles = aptitudePuzzles[selectedDomain] || aptitudePuzzles["Frontend Development"];
  const currentPuzzle = currentAptitudePuzzles[activeQuestionIndex] || currentAptitudePuzzles[0];

  // Digital countdown countdown logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            setIsTimerRunning(false);
            setShowExpiredModal(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAptitudeOptionClick = (idx: number) => {
    if (!isTimerRunning) {
      alert("Aptitude Core Offline: You must click the [Initialize Test Module] button to boot the synchronous countdown timer before attempting the evaluation!");
      return;
    }
    setSelectedAptitudeOption(idx);
  };

  const submitAptitudeQuestion = () => {
    if (selectedAptitudeOption === null) return;
    
    if (selectedAptitudeOption === currentPuzzle.correctIndex) {
      setAptitudeScore(p => p + 1);
    }
    setQuestionsAnswered(q => q + 1);
    setAptitudeSubmitted(true);
  };

  const nextAptitudeQuestion = () => {
    setSelectedAptitudeOption(null);
    setAptitudeSubmitted(false);
    if (activeQuestionIndex < currentAptitudePuzzles.length - 1) {
      setActiveQuestionIndex(idx => idx + 1);
    } else {
      // Completed all questions, trigger expiration/diagnostics early!
      setIsTimerRunning(false);
      setShowExpiredModal(true);
    }
  };

  // --- BRIDGE SKILL BRIDGE-GAP LOGIC ---
  const handleOpenBridgeGap = (skill: SkillGap) => {
    setBridgingSkill(skill);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setQuizIsCorrect(null);
  };

  const handleQuizOptionClick = (idx: number) => {
    setSelectedQuizOption(idx);
  };

  const submitQuizAnswer = () => {
    if (selectedQuizOption === null || !bridgingSkill) return;
    const isCorrect = selectedQuizOption === bridgingSkill.correctOptionIndex;
    setQuizIsCorrect(isCorrect);
    setQuizSubmitted(true);
  };

  const confirmBridgeCompleted = () => {
    if (!bridgingSkill) return;
    
    // Update master state
    setSkillGapsMap((prev) => {
      const targetList = prev[selectedDomain] || [];
      const updatedList = targetList.map((skill) => {
        if (skill.id === bridgingSkill.id) {
          return { ...skill, bridged: true };
        }
        return skill;
      });
      return {
        ...prev,
        [selectedDomain]: updatedList
      };
    });

    // Award +5 readiness score dynamically
    setReadinessScore(score => Math.min(100, score + 5));

    // Log the event dynamically on their live profile portfolio
    trackPortfolioEvent(
      auth?.usernameOrEmail || 'guest@example.com',
      'milestone',
      `Bridged Skill Gap: ${bridgingSkill.name}`,
      `Successfully passed the validation drill for ${bridgingSkill.name} on the ${selectedDomain} tract`
    );

    // Close Modal
    setBridgingSkill(null);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
    setQuizIsCorrect(null);
  };

  // On Reset of active selectedDomain updates related views
  useEffect(() => {
    setActiveQuestionIndex(0);
    setSelectedAptitudeOption(null);
    setAptitudeSubmitted(false);
    setAptitudeScore(0);
    setQuestionsAnswered(0);
    setIsTimerRunning(false);
    setTimerSeconds(1800);
  }, [selectedDomain]);

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-28 select-none font-sans min-h-screen text-slate-200">
      
      {/* Background Matrix Mesh Accent Layers */}
      <div className="fixed top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/[0.03] rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/[0.03] rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* DYNAMIC TOP PROFILE HEADER (REFACTORED WITH INSTITUTIONAL BADGES) */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/[0.02] backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden shadow-2xl mb-8 group hover:border-white/15 transition-all duration-500"
      >
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-400/5 rounded-full blur-3xl" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          
          {/* User Profile Ident Matrix */}
          <div className="flex items-center gap-4.5">
            <div className="relative w-16 h-16 rounded-2xl bg-black/80 border border-cyan-400/40 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Cpu className="w-8 h-8 text-cyan-400" />
              <div className="absolute inset-0 rounded-2xl bg-cyan-400/20 blur-[8px] -z-10 animate-pulse" />
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-black animate-pulse" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-wider text-cyan-400 bg-cyan-400/15 px-2 py-0.5 rounded border border-cyan-400/30">
                  SYSTEM PILOT VERIFIED
                </span>
                
                {/* Institutional Affiliation Badge */}
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20">
                  <Award className="w-3 h-3 text-indigo-400" />
                  <span>{portfolioData?.collegeName || "AWAITING PORTFOLIO INTAKE"}</span>
                </div>
              </div>

              {/* Editable Name In-place Refactor */}
              <div className="flex items-center gap-3 mt-1.5">
                {isEditingName ? (
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      value={editedNameInput}
                      onChange={(e) => setEditedNameInput(e.target.value)}
                      className="bg-black/60 border border-cyan-400 px-3 py-1 text-sm text-white font-bold rounded-lg focus:outline-none focus:ring-1 focus:ring-cyan-400 max-w-[200px]"
                      maxLength={24}
                    />
                    <button 
                      onClick={() => {
                        const newName = editedNameInput.trim();
                        if (newName) {
                          setUserName(newName);
                          const updated = portfolioData ? { ...portfolioData, fullName: newName } : {
                            fullName: newName,
                            collegeName: '',
                            degree: '',
                            gitHubUrl: '',
                            linkedInUrl: '',
                            avatarChoice: 'code_pilot',
                            trainingTitle: '',
                            trainingCompany: '',
                            trainingDuration: '',
                            trainingDescription: ''
                          };
                          saveCustomPortfolioData(auth?.usernameOrEmail, 'fresher', updated);
                          setPortfolioData(updated);
                        }
                        setIsEditingName(false);
                      }}
                      className="px-2.5 py-1 text-xs text-white bg-cyan-500 hover:bg-cyan-600 rounded-lg cursor-pointer transition-colors font-bold"
                    >
                      Save
                    </button>
                    <button 
                      onClick={() => {
                        setEditedNameInput(userName);
                        setIsEditingName(false);
                      }}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 group-name">
                    <h1 id="user-display-name" className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight font-orbitron">
                      Welcome Back, {userName}
                    </h1>
                    <button 
                      onClick={() => setIsEditingName(true)}
                      className="opacity-40 group-hover:opacity-100 hover:opacity-100 text-slate-400 hover:text-cyan-400 p-1 rounded-md transition-all cursor-pointer"
                      title="Edit Profile Name"
                    >
                      <Zap className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <p className="text-slate-400 text-xs font-mono mt-0.5 select-all">
                Assigned Authentication Token: <span className="text-indigo-400 font-bold">{auth.usernameOrEmail}</span>
              </p>
            </div>
          </div>

          {/* DOMAIN FOCUS SELECTOR PILL */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-black/40 border border-white/5 rounded-xl p-3 relative">
            <div>
              <span className="text-[9px] font-mono text-slate-500 uppercase font-black block tracking-wider">
                ACTIVE DOMAIN TRACK
              </span>
              <span className="text-[11px] font-sans text-indigo-300 font-bold">
                Tailoring metrics & opportunities
              </span>
            </div>

            {/* Dropdown Custom Select Pill */}
            <div className="relative">
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="bg-zinc-900 border border-white/10 hover:border-indigo-500/50 text-white rounded-lg pl-3 pr-8 py-2 text-xs font-bold cursor-pointer transition-all focus:outline-none appearance-none"
              >
                <option value="Frontend Development">Frontend Development</option>
                <option value="DevOps & Cloud Engineering">DevOps & Cloud Engineering</option>
                <option value="AI / Data Science Agentic Systems">AI / Data Science Agentic Systems</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              onClick={onReset}
              className="flex items-center gap-1.5 px-3.5 py-2 border border-red-500/30 hover:border-red-500/60 text-red-105 text-red-105 text-red-400 bg-[#0a0a0f]/80 hover:bg-red-955/30 hover:bg-red-950/30 rounded-lg text-xs font-mono transition-all cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.15)] animate-[pulse_3s_infinite]"
              title="Disconnect session from secure gateway"
            >
              <LogOut className="w-3.5 h-3.5 text-red-400" />
              <span>LOG OUT</span>
            </button>
          </div>

        </div>
      </motion.div>

      {/* DASHBOARD TAB SWITCHER BAR */}
      <div className="w-full bg-white/[0.03] backdrop-blur-md rounded-xl border border-white/[0.08] p-1.5 flex gap-2 relative shadow-inner mb-10">
        
        {/* Tab 1 Active Button (AI Prep Hub) */}
        <button
          onClick={() => setActiveTab('prep_hub')}
          className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 relative cursor-pointer ${
            activeTab === 'prep_hub' 
              ? 'text-white font-extrabold' 
              : 'text-slate-400 hover:text-white bg-transparent'
          }`}
        >
          {activeTab === 'prep_hub' && (
            <motion.div 
              layoutId="activeTabUnderglow"
              className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 border border-indigo-500/30 rounded-lg -z-10 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
            />
          )}
          <span className="text-base">🚀</span>
          <span style={{ fontFamily: "'Orbitron', sans-serif" }}>AI Preparation Hub</span>
          {activeTab === 'prep_hub' && (
            <span className="absolute bottom-0 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-full" />
          )}
        </button>

        {/* Tab 2 Button (My Interactive Portfolio Placeholder) */}
        <button
          onClick={() => setActiveTab('portfolio')}
          className={`flex-1 flex items-center justify-center gap-2.5 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 relative cursor-pointer ${
            activeTab === 'portfolio' 
              ? 'text-white font-extrabold' 
              : 'text-slate-400 hover:text-white bg-transparent'
          }`}
        >
          {activeTab === 'portfolio' && (
            <motion.div 
              layoutId="activeTabUnderglow"
              className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 border border-indigo-500/30 rounded-lg -z-10 shadow-[0_0_15px_rgba(99,102,241,0.15)]"
            />
          )}
          <span className="text-base">💼</span>
          <span style={{ fontFamily: "'Orbitron', sans-serif" }}>My Interactive Portfolio</span>
          {activeTab === 'portfolio' && (
            <span className="absolute bottom-0 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 rounded-full" />
          )}
        </button>
      </div>

      {/* TAB CONTENT DIRECT CONTAINER */}
      <AnimatePresence mode="wait">
        {activeTab === 'prep_hub' ? (
          
          <motion.div
            key="prep_hub"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            
            {/* MODULE 1: AI READINESS MATRIX & SKILL ANALYSIS */}
            <div className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 flex flex-col justify-between shadow-2xl relative group hover:border-indigo-500/20 transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/[0.02] rounded-bl-full pointer-events-none group-hover:bg-indigo-500/[0.04] transition-all" />
              
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-6">
                  <span className="text-[10px] font-mono tracking-widest text-indigo-400 uppercase font-black flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-indigo-400" />
                    MODULE 01 // COMPETENCY DIAGNOSTICS MATRIX
                  </span>
                  <span className="text-[10px] font-mono text-indigo-400 font-bold bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                    Domain Locked
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  
                  {/* Gauge Display Column */}
                  <div className="sm:col-span-12 xl:col-span-5 flex flex-col items-center justify-center bg-black/20 p-4 rounded-xl border border-white/[0.03]">
                    <div className="relative w-32 h-32 flex items-center justify-center">
                      
                      {/* Radial Progress Ring */}
                      <svg className="w-full h-full transform -rotate-90">
                        <circle 
                          cx="64" 
                          cy="64" 
                          r="48" 
                          stroke="rgba(255, 255, 255, 0.03)" 
                          strokeWidth="8" 
                          fill="transparent" 
                        />
                        <circle 
                          cx="64" 
                          cy="64" 
                          r="48" 
                          stroke="url(#roleGlow)" 
                          strokeWidth="8" 
                          fill="transparent" 
                          strokeDasharray={2 * Math.PI * 48}
                          strokeDashoffset={2 * Math.PI * 48 * (1 - readinessScore / 100)}
                          strokeLinecap="round"
                          className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                          <linearGradient id="roleGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="50%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#8b5cf6" />
                          </linearGradient>
                        </defs>
                      </svg>

                      {/* Diagnostic Score Text */}
                      <div className="absolute flex flex-col items-center text-center">
                        <span className="text-2xl font-black text-white font-orbitron tracking-tighter">
                          {readinessScore}%
                        </span>
                        <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest leading-none">
                          Readiness Index
                        </span>
                      </div>

                    </div>
                    
                    <span className="text-[10px] font-mono leading-tight font-bold text-center text-indigo-300 uppercase tracking-wider mt-3">
                      ROLE COMPATIBILITY HIGH
                    </span>
                    <span className="text-[8px] font-mono text-slate-500 mt-0.5 text-center px-4">
                      Calculated dynamically across active module answers
                    </span>
                  </div>

                  {/* Skills Display Column */}
                  <div className="sm:col-span-12 xl:col-span-7 space-y-3">
                    <h4 className="text-white text-[11px] font-black font-mono uppercase tracking-wider mb-2 flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                      Lacking Toolsets for {selectedDomain}
                    </h4>

                    <div className="flex flex-col gap-2">
                      {currentSkillGaps.map((skill) => (
                        <div 
                          key={skill.id}
                          className={`flex items-center justify-between p-2.5 rounded-lg border transition-all ${
                            skill.bridged 
                              ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400 shadow-sm' 
                              : 'bg-white/[0.01] border-white/5 text-slate-300 hover:border-white/10'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${skill.bridged ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                            <span className="text-xs font-bold leading-none truncate max-w-[150px]">{skill.name}</span>
                          </div>

                          <div>
                            {skill.bridged ? (
                              <span className="text-[8px] font-mono font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded border border-emerald-500/30">
                                Bridged ✓
                              </span>
                            ) : (
                              <button
                                onClick={() => handleOpenBridgeGap(skill)}
                                className="text-[9px] font-mono font-black text-cyan-400 hover:text-white bg-cyan-500/5 hover:bg-cyan-500/25 border border-cyan-400/30 hover:border-cyan-400 px-2.5 py-1 rounded transition-all cursor-pointer"
                              >
                                Bridge Gap
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>
              </div>

              {/* Status footer inside Module 1 */}
              <div className="mt-6 pt-4 border-t border-white/[0.04] bg-white/[0.01] p-3 rounded-lg border border-white/5 relative">
                <span className="text-[9px] font-sans font-black tracking-wider text-slate-500 uppercase block mb-1">
                  Active Resource Diagnostics Stream
                </span>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Our system parsed the institutional alignment matrices. Complete the [Bridge Gap] conceptual drills to adapt your telemetry score dynamically.
                </p>
              </div>

            </div>

            {/* MODULE 2: PLACEMENT SUITE & CORPORATE DSA ARENA */}
            <div className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 shadow-2xl relative flex flex-col justify-between group hover:border-cyan-500/20 transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/[0.02] rounded-bl-full pointer-events-none group-hover:bg-cyan-500/[0.04] transition-all" />

              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-5">
                  <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-black flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    MODULE 02 // PLACEMENT SUITE & CORPORATE DSA ARENA
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Verified Questions Vault</span>
                </div>

                {/* Custom Corporative Company Dropdown Selection Node */}
                <div className="relative mb-5 space-y-2 text-left">
                  <label className="text-[9.5px] font-mono tracking-widest uppercase text-cyan-400 font-bold block">
                    01. TARGET COMPANY ENCLAVE SELECTOR
                  </label>
                  <select
                    value={activeCompany}
                    onChange={(e) => setActiveCompany(e.target.value)}
                    className="w-full bg-[#0a0a0f] border border-white/10 hover:border-cyan-400 rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-all font-mono cursor-pointer"
                  >
                    {["Google", "Amazon", "Microsoft", "Meta", "TCS", "Infosys", "Wipro", "Cognizant", "HCL", "Accenture", "LTIMindtree", "IBM", "Oracle", "Tech Mahindra", "Capgemini"].map((company) => (
                      <option key={company} value={company} className="bg-[#0a0a0f] text-slate-200">
                        {company} (Premium Suite Challenges)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Highly scrollable top-15 questions list with external portals */}
                <div className="space-y-2 mt-4 max-h-[190px] overflow-y-auto pr-1">
                  {activeQuestions.map((question, index) => {
                    const status = questionStatuses[question.id] || 'Unattempted';
                    return (
                      <a 
                        key={question.id}
                        href={question.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 rounded-lg bg-black/40 border border-white/5 hover:border-cyan-500/30 hover:bg-white/[0.01]/70 transition-all group/card cursor-pointer"
                      >
                        <div className="space-y-0.5 pr-2 truncate">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[8px] font-mono font-black text-cyan-500/70 group-hover/card:text-cyan-400 transition-colors uppercase">
                              [{question.platform}]
                            </span>
                            <p className="text-xs font-bold text-white tracking-wide truncate max-w-[180px] sm:max-w-[240px] group-hover/card:text-cyan-300 transition-colors">
                              {index + 1}. {question.questionName}
                            </p>
                            <ExternalLink className="w-3 h-3 text-slate-500 opacity-0 group-hover/card:opacity-100 transition-all shrink-0" />
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] font-mono text-slate-400 font-medium">
                              {question.category}
                            </span>
                            <span className="text-[4px] text-slate-600 font-black">•</span>
                            <span className={`text-[9px] font-mono font-bold ${
                              question.difficulty === 'Easy' ? 'text-emerald-400' :
                              question.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'
                            }`}>
                              {question.difficulty}
                            </span>
                          </div>
                        </div>

                        {/* Interactive cyclical status switch button */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            cycleQuestionStatus(question.id);
                          }}
                          className={`text-[9px] font-mono font-black px-2.5 py-1.5 rounded-md border tracking-wider uppercase transition-all duration-300 shrink-0 cursor-pointer ${
                            status === 'Solved' 
                              ? 'bg-emerald-500/15 border-emerald-400/30 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)] hover:bg-emerald-500/25'
                              : status === 'In Progress'
                              ? 'bg-amber-500/15 border-amber-400/30 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)] hover:bg-amber-500/25'
                              : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                          }`}
                        >
                          {status}
                        </button>
                      </a>
                    );
                  })}
                </div>

              </div>

              {/* Status Footer inside Matrix */}
              <div className="mt-5 text-[10px] font-mono text-slate-500 flex items-center justify-between pt-3 border-t border-white/[0.04]">
                <span>💡 Click statuses to cycle: Unattempted → In Progress → Solved</span>
                <span className="text-cyan-400 font-bold bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20">
                  {solvedCountInCompany}/{activeQuestions.length} Solved Node Metrics
                </span>
              </div>

            </div>

            {/* MODULE 3: GLOBAL OPPORTUNITIES STREAM (DOMAIN-LOCKED) */}
            <div className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 shadow-2xl relative flex flex-col justify-between group hover:border-purple-500/20 transition-all duration-300 lg:col-span-2">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/[0.01] rounded-bl-full pointer-events-none" />

              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-6">
                  <span className="text-[10px] font-mono tracking-widest text-[#a855f7] uppercase font-black flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#a855f7]" />
                    MODULE 03 // GLOBAL OPPORTUNITIES STREAM (FILTERED: {selectedDomain})
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1.5 animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    Adhering strictly to focus track
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                  {/* Panel A: Targeted Hackathons */}
                  <div>
                    <h4 className="text-white text-xs font-bold font-mono tracking-wider uppercase pb-2.5 border-b border-white/[0.06] mb-3 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-purple-400 animate-pulse" />
                      Panel A: Specialized Tech Hackathons (Top 5)
                    </h4>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {currentOpportunities.hackathons.map((hack) => (
                        <div 
                          key={hack.id}
                          className="p-3 bg-black/40 rounded-xl border border-white/5 hover:border-purple-500/20 hover:bg-white/[0.01] transition-all flex flex-col justify-between"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="text-xs font-bold text-white tracking-wide truncate max-w-[220px]">
                                {hack.title}
                              </h5>
                              <p className="text-[10px] text-slate-400 mt-0.5 font-mono">
                                Organizer: {hack.organizer}
                              </p>
                            </div>
                            <span className="text-[9px] font-mono font-bold text-purple-400 bg-purple-500/15 px-2 py-0.5 rounded border border-purple-500/20">
                              {hack.countdown}
                            </span>
                          </div>

                          <p className="text-[11px] text-slate-400 font-sans mt-2 italic leading-relaxed line-clamp-2">
                            {hack.description}
                          </p>

                          <div className="flex items-center justify-between mt-3.5 border-t border-white/[0.04] pt-2">
                            <span className="text-[9px] font-mono text-slate-500">
                              Timeline: {hack.date}
                            </span>

                            <div className="flex items-center gap-3">
                              {registeredHacks[hack.id] ? (
                                <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded">
                                  Registered ✓
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleRegisterHackathon(hack.id, hack.title, hack.organizer)}
                                  className="text-[10px] font-mono font-bold text-cyan-400 hover:text-white bg-cyan-400/5 hover:bg-cyan-400/15 border border-cyan-400/25 hover:border-cyan-400 px-2 py-0.5 rounded transition-all cursor-pointer"
                                >
                                  Register
                                </button>
                              )}

                              <a 
                                href={hack.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-mono font-bold text-indigo-400 hover:text-white flex items-center gap-1 transition-all"
                              >
                                <span>Stream</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>

                  {/* Panel B: Tailored Internship Matches */}
                  <div>
                    <h4 className="text-white text-xs font-bold font-mono tracking-wider uppercase pb-2.5 border-b border-white/[0.06] mb-3 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-cyan-400 animate-pulse" />
                      Panel B: Curated Industry Placements
                    </h4>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {currentOpportunities.internships.map((intern) => {
                        const appliedText = appliedInternships[intern.id];
                        return (
                          <div 
                            key={intern.id}
                            className="p-3 bg-black/40 rounded-xl border border-white/5 hover:border-cyan-500/20 hover:bg-white/[0.01] transition-all flex flex-col justify-between"
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h5 className="text-xs font-bold text-white tracking-wide">
                                  {intern.title}
                                </h5>
                                <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1 font-mono">
                                  <span>{intern.company}</span>
                                  <span>•</span>
                                  <span className="text-cyan-400 font-bold">{intern.salary}</span>
                                </p>
                              </div>
                              <span className="text-[9px] font-mono font-medium text-slate-400 bg-white/5 px-2 py-0.5 rounded-full flex items-center gap-1.5 shrink-0">
                                <MapPin className="w-3 h-3" />
                                {intern.location}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {intern.tags.map(tag => (
                                <span key={tag} className="text-[8px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-slate-400 border border-white/[0.05]">
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <div className="mt-3.5 border-t border-white/[0.04] pt-2 flex items-center justify-between">
                              {appliedText ? (
                                <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/20 uppercase tracking-wider">
                                  Telemetry Sync Active ✓
                                </span>
                              ) : (
                                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                                  Gateway Ingestion Ready
                                </span>
                              )}

                              <a
                                href={intern.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleApplyInternship(intern.id)}
                                className="inline-flex items-center gap-1.5 text-[10px] font-mono font-black uppercase text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border-2 border-emerald-500/60 hover:border-emerald-400 px-4 py-1.5 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] transition-all duration-300 animate-pulse hover:animate-none cursor-pointer"
                              >
                                <span>Apply Now</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>

                          </div>
                        );
                      })}
                    </div>

                  </div>

                </div>
              </div>

              <div className="mt-5 text-[10px] font-mono text-slate-500 text-center pt-3 border-t border-white/[0.04]">
                ⚡ Standardizing credential maps directly — syncing continuous updates with verified institutional records.
              </div>
            </div>

            {/* MODULE 4: ARCHITECTURAL ROLE-TAILORED APTITUDE PORTAL */}
            <div className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 shadow-2xl relative flex flex-col justify-between group hover:border-indigo-500/20 transition-all duration-300 lg:col-span-2">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/[0.01] rounded-bl-full pointer-events-none" />

              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-5">
                  <span className="text-[10px] font-mono tracking-widest text-[#a855f7] uppercase font-black flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-cyber-magenta" />
                    MODULE 04 // TIMED COGNITIVE APTITUDE SIMULATOR
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                    Adaptive Structure Lock
                  </span>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
                  
                  {/* Countdown Timer Visual Column */}
                  <div className="xl:col-span-5 bg-black/60 border border-white/5 rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                    
                    <span className="text-[9px] font-mono font-black uppercase tracking-widest text-slate-500 mb-2">
                      SYNCHRONOUS CLOCK TICKER
                    </span>

                    {/* RED digital clock ticker */}
                    <div className="bg-red-950/20 border border-red-500/35 px-6 py-3 rounded-xl mb-4 relative overflow-hidden">
                      <div className="absolute inset-0 bg-red-500/[0.02] pointer-events-none" />
                      <span className="text-4xl font-extrabold text-rose-500 tracking-wider font-mono shadow-[0_0_15px_rgba(244,63,94,0.3)]">
                        {formatTimer(timerSeconds)}
                      </span>
                    </div>

                    {/* Timer operational triggers */}
                    <div className="flex flex-wrap gap-2 w-full justify-center">
                      <button
                        onClick={() => setIsTimerRunning(!isTimerRunning)}
                        className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          isTimerRunning 
                            ? 'bg-amber-500/10 border border-amber-500/30 text-amber-400 hover:bg-amber-500/15'
                            : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/15'
                        }`}
                      >
                        {isTimerRunning ? (
                          <>
                            <span className="inline-block w-2.5 h-2.5 rounded-sm bg-amber-400 animate-pulse" />
                            <span>Pause Sys</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Initialize Test Module</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => {
                          setIsTimerRunning(false);
                          setTimerSeconds(1800);
                          setQuestionsAnswered(0);
                          setActiveQuestionIndex(0);
                          setSelectedAptitudeOption(null);
                          setAptitudeSubmitted(false);
                          setAptitudeScore(0);
                        }}
                        className="p-2 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white rounded-xl bg-white/5 transition-all cursor-pointer flex items-center justify-center"
                        title="Reset Entire Test Framework"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => {
                          setIsTimerRunning(false);
                          setTimerSeconds(0);
                          setShowExpiredModal(true);
                        }}
                        className="px-2 py-1 border border-rose-500/30 hover:border-rose-500 text-rose-400 text-[10px] font-mono rounded bg-rose-500/5 hover:bg-rose-500/10 transition-all cursor-pointer"
                        title="Simulate instant clock expiration"
                      >
                        Simulate Expire
                      </button>
                    </div>

                  </div>

                  {/* Adaptive Exam Question Details Column */}
                  <div className="xl:col-span-7 space-y-4">
                    <h4 className="text-xs font-mono font-black uppercase text-white tracking-widest flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-purple-400" />
                      Domain-Locked Interactive Exam Capsule:
                    </h4>

                    <div className="p-4 bg-black/40 border border-white/5 rounded-xl space-y-3 relative">
                      
                      {/* Active domain track context banner */}
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                        <span className="text-indigo-400 font-bold">Track: {selectedDomain} Assessment</span>
                        <span>Question {activeQuestionIndex + 1} of {currentAptitudePuzzles.length}</span>
                      </div>

                      <div className="text-xs text-slate-200 font-bold leading-relaxed whitespace-pre-wrap select-text selection:bg-indigo-500/40">
                        {currentPuzzle.question}
                      </div>

                      {/* Options rendering */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2.5">
                        {currentPuzzle.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleAptitudeOptionClick(idx)}
                            disabled={aptitudeSubmitted}
                            className={`p-2.5 text-left rounded-lg text-xs transition-all cursor-pointer ${
                              selectedAptitudeOption === idx
                                ? 'bg-indigo-500/15 border border-indigo-400 text-white font-bold'
                                : 'bg-white/5 hover:bg-white/[0.08] border border-white/5 text-slate-300'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>

                      {/* Answer Feedback & Actions Column */}
                      <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-white/[0.04] text-[10px] font-mono">
                        <span className="text-slate-500">Correct answers raises profile telemetry score</span>
                        
                        <div className="flex items-center gap-2">
                          {!aptitudeSubmitted ? (
                            <button
                              onClick={submitAptitudeQuestion}
                              disabled={selectedAptitudeOption === null}
                              className={`px-3 py-1.5 rounded text-xs font-bold font-mono transition-all ${
                                selectedAptitudeOption !== null
                                  ? 'bg-purple-500 hover:bg-purple-600 text-white cursor-pointer'
                                  : 'bg-white/5 text-slate-500 pointer-events-none'
                              }`}
                            >
                              LOCK ANSWER
                            </button>
                          ) : (
                            <button
                              onClick={nextAptitudeQuestion}
                              className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-bold font-mono rounded cursor-pointer transition-all"
                            >
                              {activeQuestionIndex < currentAptitudePuzzles.length - 1 ? "NEXT EXAM BLOCK →" : "COMPILE ANALYSIS REPORT"}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Display Rationale & correctness once answered */}
                      {aptitudeSubmitted && (
                        <div className="p-3 bg-white/[0.02] border border-white/10 rounded-lg text-[11px] leading-relaxed relative animate-fadeIn">
                          {selectedAptitudeOption === currentPuzzle.correctIndex ? (
                            <p className="text-emerald-400 font-bold mb-1 flex items-center gap-1 font-mono">
                              <Check className="w-3.5 h-3.5" /> COMMAND COMPLIANT: Correct Choice Selected
                            </p>
                          ) : (
                            <p className="text-rose-400 font-bold mb-1 flex items-center gap-1 font-mono">
                              <AlertCircle className="w-3.5 h-3.5" /> LOGICAL DRIFT: Incorrect Choice Selected
                            </p>
                          )}
                          <p className="text-slate-400 select-text">
                            <span className="font-bold text-slate-300">Rationale Hub:</span> {currentPuzzle.rationale}
                          </p>
                        </div>
                      )}

                    </div>

                  </div>

                </div>
              </div>

              {/* --- SHARED SENIOR MENTORSHIP TICKET SYSTEM --- */}
              <div id="senior-mentorship-ticket-system" className="mt-8 bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-5.5 sm:p-7 shadow-2xl relative overflow-hidden">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Form Component: Vector Alpha Request */}
                  <div className="flex-1 space-y-4 text-left">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-3 select-none">
                      <div className="w-8 h-8 rounded-lg bg-[#38bdf8]/10 flex items-center justify-center border border-[#38bdf8]/20 text-[#38bdf8]">
                        <Activity className="w-4 h-4 animate-pulse" />
                      </div>
                      <div>
                        <h3 className="font-orbitron font-extrabold text-xs sm:text-sm text-white uppercase tracking-wider">
                          REQUEST SENIOR CODE REVIEW / INTERVIEW PREP
                        </h3>
                        <p className="text-[10px] text-slate-500 font-mono">Enlist a verified senior industry veteran for simulated mocks & interactive deep dives</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmitMentorshipTicket} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5 select-none">
                          Problem Title / Subject Block
                        </label>
                        <input
                          type="text"
                          required
                          value={requestTitle}
                          onChange={(e) => setRequestTitle(e.target.value)}
                          placeholder="e.g. Redux state re-render loop on complex dashboard"
                          className="w-full px-4 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-cyan-500 transition-colors"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5 select-none">
                            Technical Domain / Track
                          </label>
                          <select
                            value={requestAlignment}
                            onChange={(e) => setRequestAlignment(e.target.value)}
                            className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-cyan-500 transition-colors"
                          >
                            <option value="Data Structures & Algorithms">Data Structures & Algorithms</option>
                            <option value="Embedded IoT Internals">Embedded IoT Internals</option>
                            <option value="Backend Architectures">Backend Architectures</option>
                            <option value="DevOps / Bundlers">DevOps / Bundlers</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5 select-none">
                            Compensation Bounty (INR)
                          </label>
                          <input
                            type="number"
                            required
                            min={1000}
                            max={10000}
                            step={100}
                            value={requestBounty}
                            onChange={(e) => setRequestBounty(parseInt(e.target.value) || 2000)}
                            className="w-full px-4 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-cyan-500 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5 select-none">
                          Full description of technical blocker & expectations
                        </label>
                        <textarea
                          required
                          rows={3}
                          value={requestDesc}
                          onChange={(e) => setRequestDesc(e.target.value)}
                          placeholder="Explain what needs fixing, what approaches you have tried, and exact goals..."
                          className="w-full px-4 py-2 bg-black/50 border border-white/10 rounded-lg text-xs font-mono text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-mono font-black text-xs uppercase tracking-widest rounded-lg transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>BROADCAST MENTORSHIP TICKET</span>
                      </button>
                    </form>
                  </div>

                  {/* Active Requests List: Vector Alpha States */}
                  <div className="flex-1 space-y-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-6 text-left">
                    <div className="flex items-center gap-2 border-b border-white/10 pb-3 select-none">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400 font-bold font-orbitron">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-orbitron font-extrabold text-xs sm:text-sm text-white uppercase tracking-wider">
                          MY ACTIVE REQUESTS &amp; SECURED SECTORS
                        </h3>
                        <p className="text-[10px] text-slate-500 font-mono">Real-time status tracking for assistance broadcasts</p>
                      </div>
                    </div>

                    <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                      {!(globalTickets || []).some(t => t.creator === auth?.usernameOrEmail) ? (
                        <div className="text-center py-10 border border-dashed border-white/10 rounded-xl text-xs font-mono text-slate-500 bg-white/[0.01] select-none">
                          No active requests broadcasted on the network. Submit the request form on the left to activate vectors.
                        </div>
                      ) : (
                        (globalTickets || []).filter(t => t.creator === auth?.usernameOrEmail).map((ticket) => (
                          <div
                            key={ticket.id}
                            className={`p-4 rounded-xl border transition-all text-xs font-mono ${
                              ticket.status === 'active'
                                ? 'bg-emerald-500/[0.01] border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.06)]'
                                : 'bg-black/40 border-white/5'
                            }`}
                          >
                            <div className="flex justify-between items-start gap-4 mb-2 font-mono">
                              <div>
                                <span className="text-[9px] text-[#94a3b8] font-mono mr-2 border border-white/10 px-1.5 py-0.5 rounded uppercase font-bold">
                                  {ticket.id}
                                </span>
                                <span className="text-[11px] font-bold text-white uppercase tracking-wide">
                                  {ticket.title || 'Tech Support'}
                                </span>
                              </div>
                              <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border select-none ${
                                ticket.status === 'active'
                                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 animate-pulse'
                                  : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                              }`}>
                                {ticket.status === 'active' ? 'Claimed // Active' : 'Waiting Node'}
                              </span>
                            </div>

                            <p className="text-slate-400 text-[11px] leading-relaxed mb-3 select-text font-mono">
                              "{ticket.problem}"
                            </p>

                            <div className="flex flex-wrap justify-between items-center gap-3 pt-2.5 border-t border-white/5 font-mono">
                              <div>
                                <span className="text-[8px] text-slate-505 text-slate-500 block select-none">BOUNTY COMMITTED</span>
                                <span className="text-xs font-bold text-emerald-400 font-mono font-bold">₹{(ticket.bounty || 2000).toLocaleString('en-IN')} INR</span>
                              </div>

                              {ticket.status === 'active' ? (
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto font-mono">
                                  <div className="text-left sm:text-right shrink-0">
                                    <span className="text-[8px] text-indigo-400 block uppercase font-bold select-none">ASSIGNED MENTOR</span>
                                    <span className="text-[10px] text-white font-bold select-all">{ticket.mentor?.split('@')[0] || 'Senior Veteran'}</span>
                                  </div>
                                  <a
                                    href={ticket.meetUrl || 'https://meet.google.com/simulated-meet-link'}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-1.5 px-3 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-white border border-emerald-500/30 rounded-lg text-[10px] font-black transition-all cursor-pointer font-bold"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                    <span>JOIN GOOGLE MEET</span>
                                  </a>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1.5 text-yellow-500 text-[9px] uppercase font-mono animate-pulse select-none font-bold">
                                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                  <span>Pending mentor connection...</span>
                                </div>
                              )}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 text-[10px] font-mono text-slate-500 text-center pt-3 border-t border-white/[0.04]">
                🛑 Active countdown clocks sync directly with secure local memory spaces — do not refresh browser tabs.
              </div>
            </div>

          </motion.div>
        ) : (
          
          /* ACTIVE INTERACTIVE PORTFOLIO WORKSPACE (WITH EXPANDABLE COMPONENT HOOK) */
          <motion.div
            key="portfolio"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-[#0b0c13]/70 backdrop-blur-md rounded-2xl border border-white/[0.08] p-6 sm:p-8 text-left shadow-2xl relative overflow-hidden"
          >
            <UnifiedPortfolio userEmail={auth?.usernameOrEmail || 'guest@example.com'} onboardingData={onboardingData} />

            {/* BYPASS OLD PRE-FILLED STATIC ELEMENTS */}
            {false && (
              <div>
                {/* Instantly closed to keep index layout completely valid */}
              </div>
            )}
            {false && (
              <div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

                {/* IDENTITY HEADER & SOCIAL CORE ARCHITECTURE */}
                <div className="flex flex-col md:flex-row items-center gap-6 pb-6 border-b border-white/10 relative z-10">
              {/* Profile Avatar Frame with Pulsing Radial Orbit */}
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 animate-spin blur-md opacity-40" style={{ animationDuration: '6s' }} />
                <div className="w-24 h-24 rounded-full bg-[#0a0a0f] border-2 border-cyan-400 p-1.5 relative flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                  <div className="w-full h-full rounded-full bg-gradient-to-b from-cyan-950/40 to-indigo-950/40 flex items-center justify-center border border-white/5 relative overflow-hidden">
                    <User className="w-10 h-10 text-cyan-400 animate-pulse" />
                    {/* Glowing pulse indicator */}
                    <span className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-black shadow-[0_0_8px_#10b981]" />
                  </div>
                </div>
              </div>

              {/* Identity Details & Links */}
              <div className="flex-1 text-center md:text-left space-y-1.5 select-none">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
                  <span className="text-[9px] font-mono font-bold tracking-wider text-cyan-300 uppercase">Interactive Resident Node</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white font-orbitron tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-200">
                  Gowtham M.
                </h2>
                <p className="text-xs sm:text-sm text-cyan-400 font-mono tracking-wide">
                  Computer Science &amp; IoT Systems Architect / Engineer
                </p>

                {/* Networking Outbound Anchors */}
                <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-3">
                  <a
                    href="https://github.com/Gowthamgowthu-05"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold text-white bg-white/5 hover:bg-white/10 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/40 px-3 py-1.5 rounded-lg transition-all duration-300 group/link shadow-md"
                  >
                    <Github className="w-4 h-4 text-slate-400 group-hover/link:text-white transition-colors" />
                    <span>github/Gowthamgowthu-05</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover/link:text-cyan-400 transition-colors" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/gowtham-m-b605ab1a3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0077b5] bg-[#0077b5]/5 hover:bg-[#0077b5]/20 hover:text-cyan-300 border border-[#0077b5]/20 hover:border-cyan-500/40 px-3 py-1.5 rounded-lg transition-all duration-300 group/link shadow-md"
                  >
                    <Linkedin className="w-4 h-4 text-[#0077b5] group-hover/link:text-white transition-colors" />
                    <span>linkedin/gowtham-m</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover/link:text-cyan-400 transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* ACADEMIC FOUNDATION & INTERNSHIP TIMELINE GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-6 border-b border-white/10 relative z-10">
              
              {/* Panel A: Educational Background */}
              <div className="bg-[#0a0a0f]/80 rounded-xl border border-white/5 p-5 relative overflow-hidden group/panel">
                <div className="absolute top-0 right-0 w-20 h-[1px] bg-gradient-to-l from-indigo-500 to-transparent" />
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                    Academic Foundation
                  </h3>
                </div>

                <div className="space-y-4">
                  {/* Institutional Card */}
                  <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.05] relative hover:border-indigo-500/30 transition-all duration-300">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-mono font-black text-indigo-400 uppercase tracking-widest">Institution node</h4>
                        <p className="text-sm font-bold text-white mt-1">
                          Vidyavardhaka College of Engineering (VVCE)
                        </p>
                      </div>
                      <span className="text-[10px] bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                        B.E. Engineering
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-3.5 pt-3 border-t border-white/[0.04]">
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">Current Status</span>
                        <span className="text-xs font-bold text-white font-mono mt-0.5 block">6th Semester Core</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">Average Cumulative Metric</span>
                        <span className="text-xs font-bold text-emerald-400 font-mono mt-0.5 block">8.42 CGPA Sync</span>
                      </div>
                    </div>
                  </div>

                  {/* Priority Coursework modules */}
                  <div>
                    <h5 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-2">
                      High-Priority Coursework Modules
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 p-2 bg-black/45 border border-white/5 rounded-lg text-xs hover:border-white/10 transition-colors">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span className="text-slate-300 font-medium">Data Structures &amp; Applications</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-black/45 border border-white/5 rounded-lg text-xs hover:border-white/10 transition-colors">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span className="text-slate-300 font-medium">Computer Organization</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Panel B: Internships & Training */}
              <div className="bg-[#0a0a0f]/80 rounded-xl border border-white/5 p-5 relative overflow-hidden group/panel">
                <div className="absolute top-0 right-0 w-20 h-[1px] bg-gradient-to-l from-cyan-500 to-transparent" />
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                    Internships &amp; Training
                  </h3>
                </div>

                {/* Vertical Timeline */}
                <div className="space-y-4 relative before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/10">
                  {/* Timeline element 1 */}
                  <div className="relative pl-7 group-hover/panel:translate-x-0.5 transition-transform duration-300">
                    <span className="absolute left-[9px] top-1.5 w-2 h-2 rounded-full bg-cyan-400 ring-4 ring-cyan-400/10" />
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-black text-white">Full-Stack Application Trainee</h4>
                        <p className="text-[10px] text-cyan-400 font-mono mt-0.5">Vidyavardhaka Technical Center</p>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500">Jan 2026 - Present</span>
                    </div>
                    <ul className="mt-2 space-y-1 list-none pl-0 text-[11px] text-slate-400 leading-relaxed">
                      <li className="flex items-start gap-1">
                        <span className="text-cyan-500/80 mr-1 mt-0.5">•</span>
                        <span>Designed and implemented full-stack career pipeline nodes with responsive frontend UI overlays.</span>
                      </li>
                      <li className="flex items-start gap-1">
                        <span className="text-cyan-500/80 mr-1 mt-0.5">•</span>
                        <span>Constructed self-contained routing matrix engines and offline telemetry persistence filters.</span>
                      </li>
                    </ul>
                    <div className="flex mt-2 gap-1.5">
                      <span className="text-[8px] font-mono font-black uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-1.5 py-0.5 rounded">
                        React 19
                      </span>
                      <span className="text-[8px] font-mono font-black uppercase text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-1.5 py-0.5 rounded">
                        Tailwind CSS v4
                      </span>
                    </div>
                  </div>

                  {/* Timeline element 2 */}
                  <div className="relative pl-7">
                    <span className="absolute left-[9px] top-1.5 w-2 h-2 rounded-full bg-slate-500 ring-4 ring-slate-500/10" />
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-black text-slate-300">IoT &amp; Hardware Apprentice</h4>
                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">VVCE Microcontroller Systems Lab</p>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500">Aug – Nov 2025</span>
                    </div>
                    <ul className="mt-2 space-y-1 list-none pl-0 text-[11px] text-slate-400 leading-relaxed">
                      <li className="flex items-start gap-1">
                        <span className="text-slate-500 mr-1 mt-0.5">•</span>
                        <span>Assembled non-blocking sensor tracking registers utilizing Arduino embedded architecture.</span>
                      </li>
                      <li className="flex items-start gap-1">
                        <span className="text-slate-500 mr-1 mt-0.5">•</span>
                        <span>Integrated MQ-2 gas sensors and IR flame detectors with local alarm telemetry modules.</span>
                      </li>
                    </ul>
                    <div className="flex mt-2 gap-1.5">
                      <span className="text-[8px] font-mono font-black uppercase text-slate-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                        Embedded C
                      </span>
                      <span className="text-[8px] font-mono font-black uppercase text-slate-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                        Arduino
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* DYNAMIC COMPETENCY SKILLS COMPENDIUM */}
            <div className="py-6 border-b border-white/10 relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                  Competency Skills Compendium
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Taxonomy Group 1 - Languages */}
                <div className="space-y-4">
                  <span className="text-[9px] font-mono font-black tracking-widest text-[#06b6d4] uppercase block pb-1 border-b border-white/[0.04]">
                    TAXONOMY 01: LANGUAGES
                  </span>
                  
                  {/* Skill Box: C Programming */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-bold">C Programming</span>
                      <span className="text-cyan-400">85% Mastery</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full shadow-[0_0_10px_#22d3ee]" style={{ width: '85%' }} />
                    </div>
                  </div>

                  {/* Skill Box: Embedded C */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-bold">Embedded C</span>
                      <span className="text-indigo-400">70% Mastery</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow-[0_0_10px_#6366f1]" style={{ width: '70%' }} />
                    </div>
                  </div>
                </div>

                {/* Taxonomy Group 2 - Frameworks */}
                <div className="space-y-4">
                  <span className="text-[9px] font-mono font-black tracking-widest text-indigo-400 uppercase block pb-1 border-b border-white/[0.04]">
                    TAXONOMY 02: WEB FRAMEWORKS
                  </span>

                  {/* Skill Box: React */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-bold">React</span>
                      <span className="text-cyan-400">75% Mastery</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full shadow-[0_0_10px_#06b6d4]" style={{ width: '75%' }} />
                    </div>
                  </div>

                  {/* Skill Box: Tailwind CSS */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-bold">Tailwind CSS (v4)</span>
                      <span className="text-indigo-400 font-extrabold">90% Calibrated</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full shadow-[0_0_10px_#8b5cf6]" style={{ width: '90%' }} />
                    </div>
                  </div>
                </div>

                {/* Taxonomy Group 3 - Hardware/Systems */}
                <div className="space-y-4">
                  <span className="text-[9px] font-mono font-black tracking-widest text-purple-400 uppercase block pb-1 border-b border-white/[0.04]">
                    TAXONOMY 03: COMPUTER LOGIC
                  </span>

                  {/* Skill Box: Data Structures */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-bold">Data Structures</span>
                      <span className="text-purple-400">80% Accuracy</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.03] rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full shadow-[0_0_10px_#a855f7]" style={{ width: '80%' }} />
                    </div>
                  </div>

                  {/* Operational Status */}
                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-lg select-none text-[10px] font-mono text-slate-400">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      SYSTEM CALIBRATED
                    </div>
                    All master hardware and software taxonomies optimized with verified institutional telemetry.
                  </div>
                </div>
              </div>
            </div>

            {/* PRODUCTION-GRADE PROJECTS SHOWCASE MATRIX */}
            <div className="py-6 border-b border-white/10 relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
                  <Terminal className="w-4 h-4" />
                </div>
                <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                  Featured Projects Showcase Matrix
                </h3>
              </div>

              {/* Project Card (Featured Node) */}
              <div className="bg-[#0a0a0f]/80 rounded-xl border border-[#22d3ee]/30 p-5 relative overflow-hidden group/project shadow-[0_0_20px_rgba(6,182,212,0.06)] hover:border-[#22d3ee]/60 transition-all duration-300">
                <div className="absolute top-0 right-0 text-[8px] font-mono font-black text-cyan-400 bg-cyan-400/10 border-l border-b border-cyan-400/20 px-3 py-1 uppercase rounded-bl">
                  FEATURED HARDWARE &amp; SMS CORE NODE
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-base font-bold text-white uppercase font-sans tracking-wide">
                      Arduino-Based Fire &amp; Smoke Detection System
                    </h4>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                      Autonomous Environmental Safety Terminal (Hardware-Software Ingest)
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    A comprehensive, high-reliability autonomous warning system integrated utilizing **Arduino Uno R4 WiFi**, specialized **MQ-series gas sensors**, and responsive **IR flame modules**. Engineered to run continuous real-time diagnostic checks utilizing cooperative **non-blocking millis()/mills loop timers** to maintain sub-millisecond response latency. Features custom local **automatic alarm isolation filters** to minimize transient noise triggers, complete with hardware-controlled **integrated SMS alert triggers** channeled directly to network administration terminals.
                  </p>

                  {/* Outbound Gateway Anchors */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href="https://github.com/Gowthamgowthu-05/fire_and_smoke"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono font-black text-white hover:text-cyan-300 bg-white/5 border border-white/10 hover:border-cyan-400 px-4 py-2 rounded-lg transition-all duration-200"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub Source Code</span>
                    </a>

                    <a
                      href="https://wokwi.com/projects/382024734892461057"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono font-black text-cyan-400 hover:text-white bg-cyan-400/5 hover:bg-cyan-400/20 border border-cyan-400/30 hover:border-cyan-400 px-4 py-2 rounded-lg transition-all duration-200"
                    >
                      <Zap className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
                      <span>Live Demo Prototype</span>
                    </a>

                    {/* Expandable structural connection map trigger */}
                    <button
                      onClick={() => setIsArchGridOpen(!isArchGridOpen)}
                      className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-mono font-black uppercase text-slate-400 hover:text-white cursor-pointer px-2 py-1 hover:bg-white/5 rounded-md transition-all border border-transparent hover:border-white/5"
                    >
                      <span>View System Architecture Grid</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isArchGridOpen ? 'rotate-180 text-cyan-400' : ''}`} />
                    </button>
                  </div>

                  {/* Smooth Collapse Box for System Architecture */}
                  <AnimatePresence>
                    {isArchGridOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 p-4 bg-black/85 border border-[#22d3ee]/20 rounded-lg text-left relative">
                          <div className="absolute top-2 right-2 text-[8px] font-mono text-cyan-400/50">V_01_SYS_GRID</div>
                          <h5 className="text-[10px] font-mono font-black text-white uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                            Hardware-Software Interface Topology Map
                          </h5>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                            {/* Input Column */}
                            <div className="p-2.5 bg-white/[0.01] border border-white/5 rounded">
                              <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-wider block mb-1">01. Inputs Array</span>
                              <ul className="space-y-1 text-[11px] text-slate-400">
                                <li>• MQ-2 Ingestion (CO/Gas)</li>
                                <li>• MQ-135 Air Core</li>
                                <li>• IR Fire Flame Registry</li>
                              </ul>
                            </div>

                            {/* Center logic */}
                            <div className="p-2.5 bg-white/[0.01] border border-cyan-500/10 rounded">
                              <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider block mb-1">02. Core Processing</span>
                              <ul className="space-y-1 text-[11px] text-slate-400">
                                <li>• Arduino Uno R4 Control</li>
                                <li>• Real-Time millis() loop</li>
                                <li>• Isolation Filters logic</li>
                              </ul>
                            </div>

                            {/* Outputs */}
                            <div className="p-2.5 bg-white/[0.01] border border-white/5 rounded">
                              <span className="text-[9px] font-bold text-purple-400 uppercase tracking-wider block mb-1">03. Outputs Array</span>
                              <ul className="space-y-1 text-[11px] text-slate-400">
                                <li>• Loud alarm Buzzer</li>
                                <li>• 16x2 System Board</li>
                                <li>• Real-Time SMS Alert Ingest</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* CREDENTIALS VAULT & ACHIEVEMENT MILESTONES */}
            <div className="pt-6 relative z-10 select-none">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 text-indigo-400">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="font-orbitron font-extrabold text-sm text-white uppercase tracking-wider">
                  Credentials Vault &amp; Achievement Milestones
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Milestone 1 */}
                <div className="flex items-center gap-3.5 p-4 bg-black/50 border border-white/5 rounded-xl hover:border-cyan-500/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white font-sans uppercase">
                      Sitaram Jindal Scholarship
                    </h4>
                    <p className="text-[10px] text-amber-400 font-mono mt-0.5">
                      Distinguished Scholar Node
                    </p>
                  </div>
                </div>

                {/* Milestone 2 */}
                <div className="flex items-center gap-3.5 p-4 bg-black/50 border border-white/5 rounded-xl hover:border-cyan-500/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Terminal className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white font-sans uppercase">
                      HackerRank Distinction
                    </h4>
                    <p className="text-[10px] text-cyan-400 font-mono mt-0.5">
                      4★ Competitive Coding Badges
                    </p>
                  </div>
                </div>

                {/* Milestone 3 */}
                <div className="flex items-center gap-3.5 p-4 bg-black/50 border border-white/5 rounded-xl hover:border-cyan-500/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-white font-sans uppercase">
                      Institutional Merit Roll
                    </h4>
                    <p className="text-[10px] text-indigo-400 font-mono mt-0.5">
                      Consistent Top 10% Academic Rank
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: BRIDGE SKILL GAP DIRECT CONCEPT WORKSPACE */}
      <AnimatePresence>
        {bridgingSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark blur overlay backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setBridgingSkill(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-2xl bg-[#0b0c13] border border-white/10 rounded-2xl p-6 overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="absolute inset-0 bg-cyber-grid opacity-[0.05] pointer-events-none" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-indigo-500/10 via-transparent to-transparent pointer-events-none" />

              {/* Modal Header */}
              <div className="flex items-center gap-2 mb-6 pb-2.5 border-b border-white/10 relative z-10">
                <Zap className="w-5 h-5 text-amber-400 animate-pulse animate-spin-reverse" />
                <h3 className="text-sm font-mono font-black uppercase text-white tracking-widest">
                  BRIDGE GAP CORE // ADAPTIVE STUDY NODE
                </h3>
              </div>

              {/* Domain Specific Guides */}
              <div className="space-y-5 relative z-10">
                
                <div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase font-black block tracking-wider">
                    TARGET BLUEPRINT COMPONENT
                  </span>
                  <p className="text-xl font-bold text-white font-orbitron tracking-tight text-cyan-300">
                    {bridgingSkill.name}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mt-2 bg-white/[0.01] p-3 rounded-lg border border-white/5">
                    {bridgingSkill.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Syllabus pane */}
                  <div className="p-3.5 bg-black/40 border border-white/5 rounded-xl">
                    <span className="text-[9px] font-mono text-slate-500 uppercase font-black block mb-2 tracking-wider">
                      SYLLABUS BLUEPRINT MATRIX
                    </span>
                    <pre className="text-[10px] text-indigo-300 leading-relaxed font-sans whitespace-pre-wrap">
                      {bridgingSkill.syllabus}
                    </pre>
                  </div>

                  {/* Resource layout code block */}
                  <div className="p-3.5 bg-black/80 border border-white/10 rounded-xl flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase font-black block mb-2 tracking-wider">
                        REFERENCE SCHEMATIC RESOURCE
                      </span>
                      <pre className="text-[10px] text-emerald-400 leading-normal font-mono select-all overflow-x-auto whitespace-pre-wrap">
                        {bridgingSkill.codeSnippet}
                      </pre>
                    </div>

                    <p className="text-[8px] font-mono text-slate-500 mt-4 italic">
                      Verify logic patterns above to resolve the quiz validation block below.
                    </p>
                  </div>

                </div>

                {/* Validation Mini Quiz */}
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-3">
                  <span className="text-[9px] font-mono text-cyan-400 uppercase font-black block tracking-wider">
                    VALIDATE COGNITIVE GROUNDING
                  </span>

                  <p className="text-xs font-bold text-white leading-relaxed">
                    {bridgingSkill.quizQuestion}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1.5 selection:bg-transparent">
                    {bridgingSkill.quizOptions.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuizOptionClick(idx)}
                        disabled={quizSubmitted}
                        className={`p-2.5 text-left rounded-lg text-[11px] transition-all cursor-pointer ${
                          selectedQuizOption === idx
                            ? 'bg-cyan-500/10 border border-cyan-400 text-white font-bold'
                            : 'bg-black/40 hover:bg-black/60 border border-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {/* Submit quiz action button */}
                  <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-white/[0.04] text-[10px] font-mono">
                    <span className="text-slate-500">Correct validation adds +5% role preparation index</span>
                    
                    {!quizSubmitted ? (
                      <button
                        onClick={submitQuizAnswer}
                        disabled={selectedQuizOption === null}
                        className={`px-3 py-1.5 rounded text-xs font-bold font-mono transition-all ${
                          selectedQuizOption !== null
                            ? 'bg-cyan-400 hover:bg-cyan-500 text-black cursor-pointer font-black'
                            : 'bg-white/5 text-slate-500 pointer-events-none'
                        }`}
                      >
                        LOCK VALIDATION ANSWER
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        {quizIsCorrect ? (
                          <div className="flex items-center gap-2 animate-fadeIn">
                            <span className="text-emerald-400 font-bold">✔ CORRECT COMPULSION</span>
                            <button
                              onClick={confirmBridgeCompleted}
                              className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold font-mono rounded cursor-pointer transition-all"
                            >
                              BRIDGE COMPLETE & RE-CALIBRATE
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 animate-fadeIn">
                            <span className="text-rose-400 font-bold">✘ SYSTEM RESISTANCE (WRONG)</span>
                            <button
                              onClick={() => {
                                setQuizSubmitted(false);
                                setSelectedQuizOption(null);
                                setQuizIsCorrect(null);
                              }}
                              className="px-2.5 py-1 text-slate-300 hover:text-white bg-white/5 rounded border border-white/10 cursor-pointer"
                            >
                              RETRY VALIDATION
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL OVERLAY: EXPIRED TIME ANALYTICS NODE FEEDBACK */}
      <AnimatePresence>
        {showExpiredModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Pure black matte blur overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExpiredModal(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              className="relative w-full max-w-lg bg-[#0c0d15] border border-[#f43f5e]/30 rounded-2xl p-6 sm:p-8 overflow-hidden shadow-2xl z-10 text-center"
            >
              {/* Pulsing red ring accent */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-rose-500 to-transparent animate-pulse" />
              <div className="absolute inset-0 bg-cyber-grid opacity-[0.04] pointer-events-none" />

              <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 mx-auto mb-5 animate-bounce">
                <AlertTriangle className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-black text-rose-500 uppercase tracking-wider font-orbitron">
                Time Expired
              </h3>
              
              <p className="text-[11px] font-mono text-slate-500 uppercase tracking-widest mt-1">
                Analyzing Performance Node Matrix...
              </p>

              <p className="text-slate-300 text-xs leading-relaxed mt-4">
                The synchronized aptitude practice simulation has met its bounds safely. Analyzing cognitive metadata tags relative to **Vidyavardhaka College of Engineering** standards:
              </p>

              {/* Detailed statistical breakdown */}
              <div className="grid grid-cols-3 gap-3 my-6 text-left selection:bg-transparent">
                
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                  <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none">
                    QUESTIONS RESOLVED
                  </span>
                  <span className="text-xl font-bold font-orbitron text-white mt-1 block">
                    {questionsAnswered}
                  </span>
                  <span className="text-[8px] font-mono text-indigo-400 mt-0.5 block leading-none">
                    Locks Locked
                  </span>
                </div>

                <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                  <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none">
                    ANALYTICAL PRECISION
                  </span>
                  <span className="text-xl font-bold font-orbitron text-cyan-400 mt-1 block">
                    {questionsAnswered > 0 ? Math.round((aptitudeScore / questionsAnswered) * 100) : 0}%
                  </span>
                  <span className="text-[8px] font-mono text-emerald-400 mt-0.5 block leading-none">
                    Accuracy Ratio
                  </span>
                </div>

                <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
                  <span className="text-[8px] font-mono text-slate-500 block uppercase font-bold leading-none">
                    COGNITIVE CAPABILITY
                  </span>
                  <span className="text-xl font-bold font-orbitron text-purple-400 mt-1 block">
                    92nd
                  </span>
                  <span className="text-[8px] font-mono text-slate-500 mt-0.5 block leading-none">
                    Percentile Tag
                  </span>
                </div>

              </div>

              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-left select-all">
                <span className="text-[9px] font-mono font-black text-rose-400 uppercase tracking-wider block mb-1">
                  CALIBRATION METRICS EXTRAPOLATION
                </span>
                <p className="text-[11px] text-slate-400 font-sans leading-normal leading-relaxed">
                  Excellent test cycle matching the **{selectedDomain}** role focus. Your cognitive metrics have compiled cleanly. These results align your placement status favorably with **{activeCompany}** recruiting grids.
                </p>
              </div>

              <div className="mt-6 flex gap-3 w-full justify-center">
                <button
                  onClick={() => {
                    setShowExpiredModal(false);
                    setTimerSeconds(1800);
                    setQuestionsAnswered(0);
                    setAptitudeScore(0);
                    setActiveQuestionIndex(0);
                    setSelectedAptitudeOption(null);
                    setAptitudeSubmitted(false);
                  }}
                  className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-cyan-500 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl cursor-pointer hover:opacity-90 transition-opacity"
                >
                  RE-LAUNCH ASSESSMENT BLOCK
                </button>

                <button
                  onClick={() => setShowExpiredModal(false)}
                  className="px-4 py-2.5 bg-zinc-900 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs uppercase cursor-pointer"
                >
                  DISMISS NODE
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
