"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Script from "next/script";

const COLORS = ["#6366f1", "#ec4899", "#14b8a6", "#f59e0b", "#3b82f6"];
const classrooms = [
  { id: 1, name: "Class 1A", grade: "Grade 1" },
  { id: 2, name: "Class 1B", grade: "Grade 1" },
  { id: 3, name: "Class 1C", grade: "Grade 1" },
  { id: 4, name: "Class 2A", grade: "Grade 2" },
  { id: 5, name: "Class 2B", grade: "Grade 2" },
  { id: 6, name: "Class 2C", grade: "Grade 2" },
  { id: 7, name: "Class 3A", grade: "Grade 3" },
  { id: 8, name: "Class 3B", grade: "Grade 3" },
  { id: 9, name: "Class 3C", grade: "Grade 3" },
  { id: 10, name: "Class 4A", grade: "Grade 4" },
  { id: 11, name: "Class 4B", grade: "Grade 4" },
  { id: 12, name: "Class 4C", grade: "Grade 4" },
  { id: 13, name: "Class 5A", grade: "Grade 5" },
  { id: 14, name: "Class 5B", grade: "Grade 5" },
  { id: 15, name: "Class 5C", grade: "Grade 5" },
  { id: 16, name: "Class 6A", grade: "Grade 6" },
  { id: 17, name: "Class 6B", grade: "Grade 6" },
  { id: 18, name: "Class 6C", grade: "Grade 6" },
  { id: 19, name: "Class 7A", grade: "Grade 7" },
  { id: 20, name: "Class 8A", grade: "Grade 8" },
  { id: 21, name: "Class 9A", grade: "Grade 9" },
  { id: 22, name: "Class 10A", grade: "Grade 10" },
  { id: 23, name: "Class 11A", grade: "Grade 11" },
  { id: 24, name: "Class 12A", grade: "Grade 12" },
];
const initialStudents = [
  { id: 1, name: "Bat-Erdene", classId: 1, className: "Class 1A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 2, name: "Batbayar", classId: 1, className: "Class 1A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 3, name: "Battulga", classId: 1, className: "Class 1A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 4, name: "Batzorig", classId: 1, className: "Class 1A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 5, name: "Batmunkh", classId: 1, className: "Class 1A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 6, name: "Munkhbayar", classId: 2, className: "Class 1B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 7, name: "Munkh-Erdene", classId: 2, className: "Class 1B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 8, name: "Munkhzul", classId: 2, className: "Class 1B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 9, name: "Munkhtsetseg", classId: 2, className: "Class 1B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 10, name: "Enkhbayar", classId: 2, className: "Class 1B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 11, name: "Enkhbat", classId: 3, className: "Class 1C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 12, name: "Enkhtuvshin", classId: 3, className: "Class 1C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 13, name: "Enkhjargal", classId: 3, className: "Class 1C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 14, name: "Enkhjin", classId: 3, className: "Class 1C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 15, name: "Enkhsaruul", classId: 3, className: "Class 1C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 16, name: "Otgonbayar", classId: 4, className: "Class 2A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 17, name: "Otgonjargal", classId: 4, className: "Class 2A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 18, name: "Otgontsetseg", classId: 4, className: "Class 2A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 19, name: "Tugsbayar", classId: 4, className: "Class 2A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 20, name: "Tugsjargal", classId: 4, className: "Class 2A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 21, name: "Naranbaatar", classId: 5, className: "Class 2B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 22, name: "Naranbaatar", classId: 5, className: "Class 2B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 23, name: "Narantsetseg", classId: 5, className: "Class 2B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 24, name: "Nandin-Erdene", classId: 5, className: "Class 2B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 25, name: "Nandintsetseg", classId: 6, className: "Class 2C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 26, name: "Boldbaatar", classId: 6, className: "Class 2C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 27, name: "Bold-Erdene", classId: 6, className: "Class 2C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 28, name: "Boldoo", classId: 6, className: "Class 2C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 29, name: "Chuluunbat", classId: 7, className: "Class 3A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 30, name: "Chuluuntsetseg", classId: 7, className: "Class 3A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 31, name: "Altangerel", classId: 7, className: "Class 3A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 32, name: "Altantsetseg", classId: 7, className: "Class 3A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 33, name: "Altansukh", classId: 8, className: "Class 3B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 34, name: "Altansarnai", classId: 8, className: "Class 3B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 35, name: "Ganbaatar", classId: 8, className: "Class 3B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 36, name: "Gantulga", classId: 8, className: "Class 3B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 37, name: "Gantsetseg", classId: 9, className: "Class 3C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 38, name: "Gan-Erdene", classId: 9, className: "Class 3C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 39, name: "Gan-Ochir", classId: 9, className: "Class 3C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 40, name: "Oyuntsetseg", classId: 9, className: "Class 3C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 41, name: "Oyunchimeg", classId: 10, className: "Class 4A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 42, name: "Oyundari", classId: 10, className: "Class 4A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 43, name: "Sarnai", classId: 10, className: "Class 4A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 44, name: "Saruul", classId: 10, className: "Class 4A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 45, name: "Saruulbaatar", classId: 11, className: "Class 4B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 46, name: "Zolboo", classId: 11, className: "Class 4B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 47, name: "Zoljargal", classId: 11, className: "Class 4B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 48, name: "Zolzaya", classId: 11, className: "Class 4B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 49, name: "Tsolmon", classId: 12, className: "Class 4C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 50, name: "Tsolmontuya", classId: 12, className: "Class 4C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 51, name: "Ariunbold", classId: 12, className: "Class 4C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 52, name: "Ariunaa", classId: 12, className: "Class 4C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 53, name: "Ariuntsetseg", classId: 13, className: "Class 5A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 54, name: "Ariun-Erdene", classId: 13, className: "Class 5A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 55, name: "Bayarmaa", classId: 13, className: "Class 5A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 56, name: "Bayarjargal", classId: 13, className: "Class 5A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 57, name: "Bayarmagnai", classId: 14, className: "Class 5B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 58, name: "Bayarsaikhan", classId: 14, className: "Class 5B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 59, name: "Khulan", classId: 14, className: "Class 5B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 60, name: "Khuslen", classId: 14, className: "Class 5B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 61, name: "Khaliun", classId: 15, className: "Class 5C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 62, name: "Khongorzul", classId: 15, className: "Class 5C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 63, name: "Khishigjargal", classId: 15, className: "Class 5C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 64, name: "Khishgee", classId: 15, className: "Class 5C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 65, name: "Uuganbayar", classId: 16, className: "Class 6A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 66, name: "Uuganzaya", classId: 16, className: "Class 6A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 67, name: "Uugan-Erdene", classId: 16, className: "Class 6A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 68, name: "Davaajargal", classId: 16, className: "Class 6A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 69, name: "Davaa", classId: 17, className: "Class 6B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 70, name: "Dorj", classId: 17, className: "Class 6B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 71, name: "Dorjderem", classId: 17, className: "Class 6B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 72, name: "Sukhbat", classId: 17, className: "Class 6B", status: "absent", arrivalTime: null, rate: 0 },
  { id: 73, name: "Sukhbaatar", classId: 18, className: "Class 6C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 74, name: "Tseren", classId: 18, className: "Class 6C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 75, name: "Tserendorj", classId: 18, className: "Class 6C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 76, name: "Tserenbat", classId: 18, className: "Class 6C", status: "absent", arrivalTime: null, rate: 0 },
  { id: 77, name: "Tserenjav", classId: 19, className: "Class 7A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 78, name: "Purevdorj", classId: 19, className: "Class 7A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 79, name: "Purevbaatar", classId: 19, className: "Class 7A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 80, name: "Purevsuren", classId: 19, className: "Class 7A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 81, name: "Amarbayasgalan", classId: 20, className: "Class 8A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 82, name: "Amaraa", classId: 20, className: "Class 8A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 83, name: "Amarsanaa", classId: 20, className: "Class 8A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 84, name: "Anu", classId: 20, className: "Class 8A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 85, name: "Anujin", classId: 21, className: "Class 9A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 86, name: "Nomin", classId: 21, className: "Class 9A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 87, name: "Nomuun", classId: 21, className: "Class 9A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 88, name: "Erdenebat", classId: 21, className: "Class 9A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 89, name: "Erdenechimeg", classId: 22, className: "Class 10A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 90, name: "Erdenezaya", classId: 22, className: "Class 10A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 91, name: "Erdenetsetseg", classId: 22, className: "Class 10A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 92, name: "Bilegt", classId: 22, className: "Class 10A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 93, name: "Bilguun", classId: 23, className: "Class 11A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 94, name: "Bilgүүн", classId: 23, className: "Class 11A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 95, name: "Tamir", classId: 23, className: "Class 11A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 96, name: "Temuulen", classId: 23, className: "Class 11A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 97, name: "Temuujin", classId: 24, className: "Class 12A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 98, name: "Tsogtbaatar", classId: 24, className: "Class 12A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 99, name: "Tsogt", classId: 24, className: "Class 12A", status: "absent", arrivalTime: null, rate: 0 },
  { id: 100, name: "Jargalmaa", classId: 24, className: "Class 12A", status: "absent", arrivalTime: null, rate: 0 },
];
const initialActivityLog = [];
const trendData = [220, 231, 215, 228, 210];
const absentTrendData = [28, 17, 33, 20, 38];
const monthlyData = [92, 89, 94, 91, 96, 93];

const mn = {
  sidebar: {
    main: "Үндсэн",
    dashboard: "Хянах самбар",
    checkin: "Ирц бүртгэл",
    classrooms: "Ангиуд",
    students: "Сурагчид",
    management: "Удирдлага",
    admin: "Админ самбар",
    reports: "Тайлан",
    darkMode: "Харанхуй горим"
  },

  topbar: {
    cutoff: "Дуусах хугацаа: 08:30",
    export: "Экспорт",
    checkin: "Ирц бүртгэх",
    searchPlaceholder: "Сурагчийн нэр эсвэл ангиар хайх..."
  },

  dashboard: {
    greeting: "Өглөөний мэнд! 👋",
    subtitle: "Лхагва, 6 сарын 4 · Ирцийн бүртгэл 08:30-д хаагдана",
    refresh: "Шинэчлэх",
    totalStudents: "Нийт сурагчид",
    present: "Ирсэн",
    absent: "Ирээгүй",
    late: "Хоцорсон",
    weeklyTrend: "7 хоногийн ирцийн өөрчлөлт",
    byClass: "Анги тус бүрийн ирц",
    recentActivity: "Сүүлийн үйлдлүүд"
  },

  checkin: {
    title: "Сурагчийн ирц бүртгэл",
    subtitle: "Сурагчид ирэхдээ өөрсдийгөө бүртгэнэ",
    manual: "Гараар бүртгэх",
    name: "Сурагчийн нэр",
    class: "Анги",
    selectClass: "Анги сонгох...",
    status: "Ирцийг тэмдэглэх",
    statusOptions: {
      present: "Ирсэн",
      late: "Хоцорсон",
      sick: "Өвчтэй",
      leave: "Чөлөөтэй",
      absent: "Ирээгүй",
    },
    mark: "Тэмдэглэх",
    qr: "QR кодоор бүртгэх",
    scanText: "Ямар ч төхөөрөмжөөс QR уншуулж бүртгүүлнэ",
    generateQR: "Шинэ код үүсгэх",
    today: "Өнөөдрийн бүртгэл",
    arrived: "ирсэн"
  },

  students: {
    title: "Бүх сурагчид",
    add: "Сурагч нэмэх",
    name: "Нэр",
    classroom: "Анги",
    today: "Өнөөдөр",
    arrival: "Ирсэн цаг",
    rate: "30 хоногийн хувь"
  },

  classrooms: {
    title: "Ангиуд",
    subtitle: "Анги дээр дарж сурагчдыг харах",
    add: "Анги нэмэх",
    total: "Нийт",
    present: "Ирсэн",
    absent: "Ирээгүй",
    rate: "Хувь"
  },

  admin: {
    title: "Админ самбар",
    settings: "Тохиргоо",
    import: "CSV оруулах",
    override: "Гараар засах",
    cutoff: "Өдөр тутмын хаах цаг",
    lateThreshold: "Хоцролтын босго",
    schoolInfo: "Сургуулийн мэдээлэл",
    save: "Хадгалах",
    addStudent: "Сурагч нэмэх",
    studentName: "Сурагчийн нэр",
    studentNamePlaceholder: "Жишээ: Emma Johnson",
    studentClass: "Анги",
    selectClass: "Анги сонгох..."
  },

  reports: {
    title: "Ирцийн тайлан",
    monthly: "Сарын үзүүлэлт",
    export: "Экспорт хийх"
  },

  notifications: {
    saved: "Амжилттай хадгалагдлаа",
    updated: "Шинэчлэгдлээ",
    error: "Алдаа гарлаа"
  }
};

export default function Home() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [students, setStudents] = useState(initialStudents);
  const [searchInput, setSearchInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [ciName, setCiName] = useState("");
  const [ciClass, setCiClass] = useState("");
  const [ciStatus, setCiStatus] = useState("present");
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [ciSuccess, setCiSuccess] = useState(null);
  const [adminTab, setAdminTab] = useState("settings");
  const [deadlineTime, setDeadlineTime] = useState("08:30");
  const [lateTime, setLateTime] = useState("08:15");
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentClass, setNewStudentClass] = useState("");
  const [newClassName, setNewClassName] = useState("");
  const [newClassGrade, setNewClassGrade] = useState("Grade 6");
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddClass, setShowAddClass] = useState(false);
  const [notif, setNotif] = useState({ visible: false, msg: "", type: "success" });
  const [classDetailId, setClassDetailId] = useState(null);
  const [overrideStatusRows, setOverrideStatusRows] = useState(initialStudents.slice(0, 12));
  const [activityLogState, setActivityLogState] = useState(initialActivityLog);
  const [expandedGrades, setExpandedGrades] = useState({});

  const trendCanvasRef = useRef(null);
  const monthlyCanvasRef = useRef(null);
  const trendChartRef = useRef(null);
  const monthlyChartRef = useRef(null);

  const presentCount = useMemo(() => students.filter((s) => s.status === "present").length, [students]);
  const absentCount = useMemo(() => students.filter((s) => s.status === "absent").length, [students]);
  const lateCount = useMemo(() => students.filter((s) => s.status === "late").length, [students]);
  const totalCount = students.length;
  const arrivedCount = presentCount + lateCount;
  const studentsBySearch = useMemo(() => {
    if (!searchInput) return [];
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(searchInput.toLowerCase()) ||
        s.className.toLowerCase().includes(searchInput.toLowerCase())
    );
  }, [searchInput, students]);
  const selectedClass = classrooms.find((c) => c.id === classDetailId);
  const classStudents = selectedClass ? students.filter((s) => s.classId === selectedClass.id) : [];

  const initCharts = () => {
    if (typeof window === "undefined" || !window.Chart || !trendCanvasRef.current || !monthlyCanvasRef.current) return;

    const trendConfig = {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        datasets: [
          {
            label: "Present",
            data: trendData,
            backgroundColor: "#22c55e44",
            borderColor: "#22c55e",
            borderWidth: 2,
            borderRadius: 4,
            maxBarThickness: 28,
          },
          {
            label: "Absent",
            data: absentTrendData,
            backgroundColor: "#ef444444",
            borderColor: "#ef4444",
            borderWidth: 2,
            borderRadius: 4,
            maxBarThickness: 28,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: "#5a6480" }, grid: { color: "rgba(42,51,72,.4)" } },
          y: {
            beginAtZero: true,
            ticks: { color: "#5a6480" },
            grid: { color: "rgba(42,51,72,.4)" },
          },
        },
      },
    };

    const monthlyConfig = {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Rate %",
            data: monthlyData,
            backgroundColor: "#6366f144",
            borderColor: "#6366f1",
            borderWidth: 2,
            borderRadius: 4,
            maxBarThickness: 28,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: "#5a6480" }, grid: { color: "rgba(42,51,72,.4)" } },
          y: {
            min: 80,
            ticks: {
              color: "#5a6480",
              callback: (value) => `${value}%`,
            },
            grid: { color: "rgba(42,51,72,.4)" },
          },
        },
      },
    };

    if (!trendChartRef.current) {
      trendChartRef.current = new window.Chart(trendCanvasRef.current, trendConfig);
    } else {
      trendChartRef.current.data = trendConfig.data;
      trendChartRef.current.options = trendConfig.options;
      trendChartRef.current.update();
    }

    if (!monthlyChartRef.current) {
      monthlyChartRef.current = new window.Chart(monthlyCanvasRef.current, monthlyConfig);
    } else {
      monthlyChartRef.current.data = monthlyConfig.data;
      monthlyChartRef.current.options = monthlyConfig.options;
      monthlyChartRef.current.update();
    }
  };

  useEffect(() => {
    initCharts();
  }, [searchInput, students]);

  useEffect(() => {
    const iconStyle = document.createElement("link");
    iconStyle.rel = "stylesheet";
    iconStyle.href = "https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@2.44.0/tabler-icons.min.css";

    const fontPreconnect1 = document.createElement("link");
    fontPreconnect1.rel = "preconnect";
    fontPreconnect1.href = "https://fonts.googleapis.com";

    const fontPreconnect2 = document.createElement("link");
    fontPreconnect2.rel = "preconnect";
    fontPreconnect2.href = "https://fonts.gstatic.com";
    fontPreconnect2.crossOrigin = "";

    const fontStylesheet = document.createElement("link");
    fontStylesheet.rel = "stylesheet";
    fontStylesheet.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap";

    document.head.append(iconStyle, fontPreconnect1, fontPreconnect2, fontStylesheet);
    return () => {
      iconStyle.remove();
      fontPreconnect1.remove();
      fontPreconnect2.remove();
      fontStylesheet.remove();
    };
  }, []);

  useEffect(() => {
    initCharts();
  }, [searchInput, students]);

  const searchPageTitle = useMemo(() => {
    if (!searchInput) return "";
    return `${studentsBySearch.length} result${studentsBySearch.length !== 1 ? "s" : ""} for \"${searchInput}\"`;
  }, [searchInput, studentsBySearch.length]);

  const classOptions = classrooms.map((c) => (
    <option key={c.id} value={c.id}>
      {c.name}
    </option>
  ));

  const classesByGrade = useMemo(() => {
    return classrooms.reduce((acc, c, index) => {
      const cls = students.filter((s) => s.classId === c.id);
      const pres = cls.filter((s) => ["present", "late"].includes(s.status)).length;
      const pct = Math.round((pres / Math.max(cls.length, 1)) * 100);
      if (!acc[c.grade]) acc[c.grade] = [];
      acc[c.grade].push({ c, cls, pres, pct, color: COLORS[index % COLORS.length] });
      return acc;
    }, {});
  }, [students]);

  function toggleGrade(grade) {
    setExpandedGrades((prev) => ({ ...prev, [grade]: !prev[grade] }));
  }

  const checkinSuggestions = useMemo(() => {
    if (ciName.length < 2) return [];
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(ciName.toLowerCase()) &&
        s.status === "absent"
    ).slice(0, 5);
  }, [ciName, students]);

  function showNotification(msg, type = "success") {
    setNotif({ visible: true, msg, type });
    window.setTimeout(() => setNotif((current) => ({ ...current, visible: false })), 3000);
  }

  function navigate(page) {
    setCurrentPage(page);
    if (page === "dashboard") {
      setSearchInput("");
    }
    if (page === "checkin") {
      setCiName("");
      setCiClass("");
      setSelectedStudentId(null);
    }
  }

  function performSearch(value) {
    setSearchInput(value);
    if (!value) {
      navigate("dashboard");
      return;
    }
    setSearchResults(studentsBySearch);
    navigate("search");
  }

  function selectStudent(id) {
    const student = students.find((s) => s.id === id);
    if (student) {
      setCiName(student.name);
      setCiClass(student.classId.toString());
      setSelectedStudentId(id);
    }
  }

  function checkIn() {
    if (!ciName || !ciClass) {
      showNotification("Please enter name and select class", "warning");
      return;
    }
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const student = selectedStudentId
      ? students.find((s) => s.id === selectedStudentId)
      : students.find((s) => s.name.toLowerCase() === ciName.toLowerCase() && s.classId === Number(ciClass));
    if (!student) {
      showNotification("Student not found in that classroom", "warning");
      return;
    }
    if (student.status === "present" || student.status === "late") {
      showNotification(`${student.name} already checked in!`, "warning");
      return;
    }
    let status = ciStatus;
    if (ciStatus === "present") {
      const [lateHour, lateMinute] = lateTime.split(":").map(Number);
      if (now.getHours() > lateHour || (now.getHours() === lateHour && now.getMinutes() >= lateMinute)) {
        status = "late";
      }
    }
    setStudents((prev) =>
      prev.map((s) =>
        s.id === student.id
          ? {
              ...s,
              status,
              arrivalTime: status === "absent" || status === "sick" || status === "leave" ? null : time,
            }
          : s
      )
    );
    const actionText =
      status === "present"
        ? "checked in"
        : status === "late"
        ? "arrived late"
        : status === "sick"
        ? "marked sick"
        : status === "leave"
        ? "marked in leave"
        : "updated status";
    setActivityLogState((prev) => [
      { name: student.name, className: student.className, time: status === "absent" || status === "sick" || status === "leave" ? "—" : time, action: actionText, color: status === "absent" ? "#ef4444" : status === "late" ? "#f59e0b" : "#22c55e" },
      ...prev,
    ].slice(0, 12));
    setCiSuccess({ name: student.name, status, time: status === "absent" || status === "sick" || status === "leave" ? "—" : time, className: student.className });
    setCiName("");
    setCiClass("");
    setCiStatus("present");
    setSelectedStudentId(null);
    showNotification(`${student.name} marked as ${statusLabel(status)}`, "success");
  }

  function openClassDetail(id) {
    setClassDetailId(id);
    navigate("classrooms");
  }

  function closeClassDetail() {
    setClassDetailId(null);
  }

  function quickOverride(id, status) {
    const student = students.find((s) => s.id === id);
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status, arrivalTime: status === "absent" ? null : "08:20" } : s
      )
    );
    if (student) {
      setActivityLogState((prev) => [
        { name: student.name, className: student.className, time: status === "absent" ? "—" : "08:20", action: `override: ${status}`, color: status === "absent" ? "#ef4444" : status === "late" ? "#f59e0b" : "#22c55e" },
        ...prev,
      ].slice(0, 12));
    }
    showNotification(`Status updated to ${status}`, "success");
  }

  function addStudent() {
    if (!newStudentName || !newStudentClass) {
      showNotification("Fill in all fields", "warning");
      return;
    }
    const classroom = classrooms.find((c) => c.id === Number(newStudentClass));
    setStudents((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        name: newStudentName,
        classId: Number(newStudentClass),
        className: classroom?.name || "Unknown",
        status: "absent",
        arrivalTime: null,
        rate: 0,
      },
    ]);
    setNewStudentName("");
    setNewStudentClass("");
    setShowAddStudent(false);
    showNotification(mn.notifications.saved, "success");
  }

  function addClass() {
    if (!newClassName) {
      showNotification("Enter a class name", "warning");
      return;
    }
    classrooms.push({
      id: classrooms.length + 1,
      name: newClassName,
      grade: newClassGrade,
    });
    setNewClassName("");
    setNewClassGrade("Grade 6");
    setShowAddClass(false);
    showNotification(`${newClassName} created`, "success");
  }

  function removeStudent(id) {
    const student = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    showNotification(`${student?.name || "Student"} removed`, "warning");
  }

  function overrideStatus(id, value) {
    if (!value) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: value,
              arrivalTime: ["absent", "sick", "leave"].includes(value) ? null : "08:20",
            }
          : s
      )
    );
    showNotification(`Override applied`, "success");
  }

  function statusLabel(status) {
    return status === "present"
      ? mn.checkin.statusOptions.present
      : status === "absent"
      ? mn.checkin.statusOptions.absent
      : status === "late"
      ? mn.checkin.statusOptions.late
      : status === "sick"
      ? mn.checkin.statusOptions.sick
      : status === "leave"
      ? mn.checkin.statusOptions.leave
      : status;
  }

  function badgeClass(status) {
    return status === "present"
      ? "badge badge-present"
      : status === "absent"
      ? "badge badge-absent"
      : status === "late"
      ? "badge badge-late"
      : status === "sick"
      ? "badge badge-sick"
      : "badge badge-leave";
  }

  return (
    <>
      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js"
        strategy="afterInteractive"
        onLoad={initCharts}
      />
      <div className="app">
        <aside className="sidebar">
          <div className="logo">
            <div className="logo-icon">🎓</div>
            <div>
              <div className="logo-text">EduTrack</div>
              <div className="logo-sub">v2.1.0</div>
            </div>
          </div>
          <nav>
            <div className="nav-section">Main</div>
            {[
              { key: "dashboard", label: mn.sidebar.dashboard },
              { key: "checkin", label: mn.sidebar.checkin },
              { key: "classrooms", label: mn.sidebar.classrooms },
              { key: "students", label: mn.sidebar.students },
            ].map((item) => (
              <div
                key={item.key}
                className={`nav-item ${currentPage === item.key ? "active" : ""}`}
                onClick={() => navigate(item.key)}
              >
                <i className="ti ti-layout-dashboard" /> {item.label}
              </div>
            ))}
            <div className="nav-section">Management</div>
            {[
              { key: "admin", label: mn.sidebar.admin },
              { key: "reports", label: mn.sidebar.reports },
            ].map((item) => (
              <div
                key={item.key}
                className={`nav-item ${currentPage === item.key ? "active" : ""}`}
                onClick={() => navigate(item.key)}
              >
                <i className="ti ti-settings" /> {item.label}
              </div>
            ))}
          </nav>
          <div className="sidebar-footer">
            <div className="nav-item">
              <i className="ti ti-moon" /> {mn.sidebar.darkMode}
            </div>
          </div>
        </aside>

        <div className="main">
          <div className="topbar">
            <div className="search-wrap">
              <i className="ti ti-search" />
              <input
                type="text"
                id="globalSearch"
                placeholder={mn.topbar.searchPlaceholder}
                className="form-input"
                value={searchInput}
                onChange={(event) => performSearch(event.target.value)}
              />
            </div>
            <div className="topbar-right">
              <div className="deadline-badge">
                <i className="ti ti-clock" style={{ fontSize: 14 }} /> {mn.topbar.cutoff}
              </div>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => showNotification("Attendance report exported!", "success")}
              >
                <i className="ti ti-download" /> {mn.topbar.export}
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => navigate("checkin")}> 
                <i className="ti ti-plus" /> {mn.topbar.checkin}
              </button>
            </div>
          </div>

          <div className="content">
            <div className={`page ${currentPage === "dashboard" ? "active" : ""}`} id="page-dashboard">
              <div className="page-header">
                <div>
                  <div className="page-title">{mn.dashboard.greeting}</div>
                  <div className="page-sub">{mn.dashboard.subtitle}</div>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={() => showNotification(mn.notifications.updated, "success")}> 
                  <i className="ti ti-refresh" /> {mn.dashboard.refresh}
                </button>
              </div>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-label">{mn.dashboard.totalStudents}</div>
                  <div className="stat-value" style={{ color: "var(--text)" }}>{totalCount}</div>
                  <div className="stat-change">5 classrooms</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">{mn.dashboard.present}</div>
                  <div className="stat-value" style={{ color: "var(--green)" }}>{presentCount}</div>
                  <div className="stat-change up">{Math.round((presentCount / totalCount) * 100)}% rate</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">{mn.dashboard.absent}</div>
                  <div className="stat-value" style={{ color: "var(--red)" }}>{absentCount}</div>
                  <div className="stat-change down">{Math.round((absentCount / totalCount) * 100)}% absent</div>
                </div>
                <div className="stat-card">
                  <div className="stat-label">{mn.dashboard.late}</div>
                  <div className="stat-value" style={{ color: "var(--yellow)" }}>{lateCount}</div>
                  <div className="stat-change">after 8:30 AM</div>
                </div>
              </div>
              <div className="grid-2">
                <div className="card">
                  <div className="card-header">
                    <span className="card-title">{mn.dashboard.weeklyTrend}</span>
                    <div className="legend">
                      <div className="legend-item"><div className="legend-dot" style={{ background: "#22c55e" }} />{mn.dashboard.present}</div>
                      <div className="legend-item"><div className="legend-dot" style={{ background: "#ef4444" }} />{mn.dashboard.absent}</div>
                    </div>
                  </div>
                  <div style={{ position: "relative", height: 700, width: "100%" }}>
                    <canvas id="trendChart" ref={trendCanvasRef} role="img" aria-label="Weekly attendance trend bar chart showing present and absent counts Monday through Friday" />
                  </div>
                </div>
                <div className="card">
                  <div className="card-header"><span className="card-title">{mn.dashboard.byClass}</span></div>
                  <div id="class-breakdown">
                    {Object.entries(classesByGrade).map(([grade, items]) => {
                      const expanded = !!expandedGrades[grade];
                      return (
                        <div className="class-group" key={grade}>
                          <button type="button" className="class-group-header" onClick={() => toggleGrade(grade)}>
                            <span>{grade}</span>
                            <span>{items.length} анги</span>
                            <span className={`chevron ${expanded ? "open" : ""}`}>▶</span>
                          </button>
                          {expanded &&
                            items.map(({ c, cls, pres, pct, color }) => (
                              <div className="class-row" key={c.id}>
                                <div className="row-meta">
                                  <span>{c.name}</span>
                                  <span>{pres}/{cls.length} · {pct}%</span>
                                </div>
                                <div className="progress-bar">
                                  <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
                                </div>
                              </div>
                            ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 16 }} className="card">
                <div className="card-header"><span className="card-title">Recent Activity</span></div>
                <div className="timeline" id="activity-feed">
                  {activityLogState.map((item, index) => (
                    <div className="timeline-item" key={`${item.name}-${item.time}-${index}`}>
                      <div className="timeline-dot" style={{ background: `${item.color}20`, color: item.color }}>
                        <i className="ti ti-user-check" style={{ fontSize: 13 }} />
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-title">{item.name} <span style={{ color: "var(--text3)" }}>{item.action}</span></div>
                        <div className="timeline-time">{item.className} · {item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={`page ${currentPage === "checkin" ? "active" : ""}`} id="page-checkin">
              <div className="page-header">
                <div>
                  <div className="page-title">{mn.checkin.title}</div>
                  <div className="page-sub">{mn.checkin.subtitle}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <div className="card">
                    <div className="card-header"><span className="card-title">{mn.checkin.manual}</span></div>
                    <div className="checkin-form">
                      <div className="form-group">
                        <label className="form-label">{mn.checkin.name}</label>
                        <input
                          type="text"
                          id="ci-name"
                          className="form-input"
                          placeholder={mn.checkin.name}
                          value={ciName}
                          onChange={(event) => setCiName(event.target.value)}
                        />
                        {checkinSuggestions.length > 0 && (
                          <div className="search-results" style={{ marginTop: 6 }}>
                            {checkinSuggestions.map((student) => (
                              <div
                                key={student.id}
                                style={{ padding: "10px 12px", cursor: "pointer", borderBottom: "1px solid var(--border)", fontSize: 13, color: "var(--text)" }}
                                onMouseDown={() => selectStudent(student.id)}
                              >
                                {student.name} <span style={{ color: "var(--text3)" }}>{student.className}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="form-group">
                        <label className="form-label">{mn.checkin.class}</label>
                        <select
                          id="ci-class"
                          className="form-input"
                          value={ciClass}
                          onChange={(event) => setCiClass(event.target.value)}
                        >
                          <option value="">{mn.checkin.selectClass}</option>
                          {classOptions}
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">{mn.checkin.status}</label>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          {[
                            { value: "present", label: mn.checkin.statusOptions.present },
                            { value: "late", label: mn.checkin.statusOptions.late },
                            { value: "sick", label: mn.checkin.statusOptions.sick },
                            { value: "leave", label: mn.checkin.statusOptions.leave },
                            { value: "absent", label: mn.checkin.statusOptions.absent },
                          ].map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              className="btn btn-ghost btn-sm"
                              style={{
                                borderColor: ciStatus === option.value ? "var(--accent)" : "var(--border)",
                                color: ciStatus === option.value ? "var(--accent)" : "var(--text2)",
                                background: ciStatus === option.value ? "rgba(99,102,241,.12)" : "transparent",
                              }}
                              onClick={() => setCiStatus(option.value)}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <button className="btn btn-success" style={{ width: "100%", justifyContent: "center", padding: 12 }} onClick={checkIn}>
                        <i className="ti ti-user-check" /> {mn.checkin.mark} {statusLabel(ciStatus)}
                      </button>
                    </div>
                    <div className={`checkin-success ${ciSuccess ? "show" : ""}`} id="ci-success">
                      <div style={{ fontSize: 40, marginBottom: 8 }}>✅</div>
                      <div style={{ fontSize: 16, fontWeight: 600, color: "var(--green)" }} id="ci-success-name">{ciSuccess?.name} marked as {ciSuccess?.status}!</div>
                      <div style={{ fontSize: 13, color: "var(--text3)", marginTop: 4 }} id="ci-success-time">Arrival time: {ciSuccess?.time} · {ciSuccess?.className}</div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="card">
                    <div className="card-header"><span className="card-title">{mn.checkin.qr}</span></div>
                    <div style={{ textAlign: "center", padding: 16 }}>
                      <div className="qr-placeholder"><i className="ti ti-qrcode" style={{ fontSize: 64, color: "var(--text3)" }} /></div>
                      <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 12 }}>{mn.checkin.scanText}</div>
                      <button className="btn btn-ghost btn-sm" onClick={() => showNotification(mn.notifications.updated, "success")}><i className="ti ti-refresh" /> {mn.checkin.generateQR}</button>
                    </div>
                  </div>
                  <div className="card" style={{ marginTop: 16 }}>
                    <div className="card-header">
                      <span className="card-title">{mn.checkin.today}</span>
                      <span id="today-count" className="badge badge-present">{arrivedCount} {mn.checkin.arrived}</span>
                    </div>
                    <div id="todays-checkins" style={{ maxHeight: 200, overflowY: "auto" }}>
                      {students.filter((s) => s.status !== "absent").slice(0, 8).map((student) => (
                        <div key={student.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(42,51,72,.4)" }}>
                          <div className="avatar" style={{ background: statusBg(student.status), color: statusColor(student.status), width: 32, height: 32, fontSize: 12 }}>
                            {student.name[0]}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, color: "var(--text)" }}>{student.name}</div>
                            <div style={{ fontSize: 11, color: "var(--text3)" }}>{student.className}</div>
                          </div>
                          <span className={badgeClass(student.status)}>{student.arrivalTime || statusLabel(student.status)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`page ${currentPage === "classrooms" ? "active" : ""}`} id="page-classrooms">
              <div className="page-header">
                <div>
                  <div className="page-title">{mn.classrooms.title}</div>
                  <div className="page-sub">{mn.classrooms.subtitle}</div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => setShowAddClass(true)}><i className="ti ti-plus" /> {mn.classrooms.add}</button>
              </div>
              {classDetailId === null ? (
                <div id="classrooms-list">
                  {classrooms.map((c, index) => {
                    const cls = students.filter((s) => s.classId === c.id);
                    const pres = cls.filter((s) => s.status === "present" || s.status === "late").length;
                    const abs = cls.filter((s) => s.status === "absent").length;
                    const pct = Math.round((pres / Math.max(cls.length, 1)) * 100);
                    return (
                      <div key={c.id} className="class-card" onClick={() => openClassDetail(c.id)}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <div>
                            <div className="class-name">{c.name}</div>
                            <div className="class-meta">{c.grade} · {cls.length} {mn.classrooms.total.toLowerCase()}</div>
                          </div>
                          <i className="ti ti-chevron-right" style={{ color: "var(--text3)" }} />
                        </div>
                        <div className="class-stats">
                          <div className="class-stat"><div className="class-stat-val" style={{ color: "var(--text)" }}>{cls.length}</div><div className="class-stat-lbl">{mn.classrooms.total}</div></div>
                          <div className="class-stat"><div className="class-stat-val" style={{ color: "var(--green)" }}>{pres}</div><div className="class-stat-lbl">{mn.classrooms.present}</div></div>
                          <div className="class-stat"><div className="class-stat-val" style={{ color: "var(--red)" }}>{abs}</div><div className="class-stat-lbl">{mn.classrooms.absent}</div></div>
                          <div className="class-stat"><div className="class-stat-val" style={{ color: COLORS[index] }}>{pct}%</div><div className="class-stat-lbl">{mn.classrooms.rate}</div></div>
                        </div>
                        <div style={{ marginTop: 10 }}>
                          <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%`, background: COLORS[index] }} /></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div id="class-detail" style={{ display: "block" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                    <button className="btn btn-ghost btn-sm" onClick={closeClassDetail}><i className="ti ti-arrow-left" /> Back</button>
                    <div className="page-title" id="class-detail-title">{selectedClass?.name}</div>
                  </div>
                  <div className="card">
                    <table>
                      <thead>
                        <tr><th>Student</th><th>Status</th><th>Arrival Time</th><th>Actions</th></tr>
                      </thead>
                      <tbody id="class-detail-body">
                        {classStudents.map((student) => (
                          <tr className="student-row" key={student.id}>
                            <td>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div className="avatar" style={{ background: statusBg(student.status), color: statusColor(student.status), width: 28, height: 28, fontSize: 11 }}>{student.name[0]}</div>
                                {student.name}
                              </div>
                            </td>
                            <td><span className={badgeClass(student.status)}>{statusLabel(student.status)}</span></td>
                            <td style={{ fontFamily: "DM Mono, monospace" }}>{student.arrivalTime || "—"}</td>
                            <td>
                              <button className="btn btn-ghost btn-sm" onClick={() => quickOverride(student.id, "present")}><i className="ti ti-check" style={{ color: "var(--green)" }} /></button>
                              <button className="btn btn-ghost btn-sm" onClick={() => quickOverride(student.id, "absent")} style={{ marginLeft: 4 }}><i className="ti ti-x" style={{ color: "var(--red)" }} /></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className={`page ${currentPage === "students" ? "active" : ""}`} id="page-students">
              <div className="page-header">
                <div>
                  <div className="page-title">{mn.students.title}</div>
                  <div className="page-sub" id="students-count">{totalCount} {mn.students.name.toLowerCase()} across {classrooms.length} {mn.sidebar.classrooms.toLowerCase()}</div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => setShowAddStudent(true)}><i className="ti ti-plus" /> {mn.students.add}</button>
              </div>
              <div className="card">
                <table>
                  <thead>
                    <tr><th>Name</th><th>Classroom</th><th>Today</th><th>Arrival</th><th>30-day Rate</th><th>Actions</th></tr>
                  </thead>
                  <tbody id="students-table">
                    {students.map((student) => (
                      <tr className="student-row" key={student.id}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div className="avatar" style={{ background: statusBg(student.status), color: statusColor(student.status), width: 28, height: 28, fontSize: 11 }}>{student.name[0]}</div>
                            {student.name}
                          </div>
                        </td>
                        <td>{student.className}</td>
                        <td><span className={badgeClass(student.status)}>{statusLabel(student.status)}</span></td>
                        <td style={{ fontFamily: "DM Mono, monospace" }}>{student.arrivalTime || "—"}</td>
                        <td>
                          <div className="progress-bar" style={{ width: 80, display: "inline-block", verticalAlign: "middle", marginRight: 6 }}>
                            <div className="progress-fill" style={{ width: `${student.rate}%`, background: "var(--green)" }} />
                          </div>
                          <span style={{ fontSize: 11, color: "var(--text3)" }}>{student.rate}%</span>
                        </td>
                        <td>
                          <button className="btn btn-ghost btn-sm" onClick={() => showNotification(`Edit form for ${student.name} (demo)`, "success")}><i className="ti ti-edit" /></button>
                          <button className="btn btn-danger btn-sm" onClick={() => removeStudent(student.id)} style={{ marginLeft: 4 }}><i className="ti ti-trash" /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={`page ${currentPage === "admin" ? "active" : ""}`} id="page-admin">
              <div className="page-header">
                <div>
                  <div className="page-title">{mn.admin.title}</div>
                  <div className="page-sub">{mn.admin.save}</div>
                </div>
              </div>
              <div className="tabs">
                <div className={`tab ${adminTab === "settings" ? "active" : ""}`} onClick={() => setAdminTab("settings")}>{mn.admin.settings}</div>
                <div className={`tab ${adminTab === "import" ? "active" : ""}`} onClick={() => setAdminTab("import")}>{mn.admin.import}</div>
                <div className={`tab ${adminTab === "override" ? "active" : ""}`} onClick={() => setAdminTab("override")}>{mn.admin.override}</div>
              </div>
              <div id="admin-settings" style={{ display: adminTab === "settings" ? "block" : "none" }}>
                <div className="grid-2">
                      <div className="card">
                    <div className="card-header"><span className="card-title">{mn.admin.settings}</span></div>
                    <div className="form-group">
                      <label className="form-label">Daily Cutoff Time</label>
                      <input type="time" className="form-input" value={deadlineTime} onChange={(event) => setDeadlineTime(event.target.value)} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{mn.admin.lateThreshold}</label>
                      <input type="time" className="form-input" value={lateTime} onChange={(event) => setLateTime(event.target.value)} />
                    </div>
                    <button className="btn btn-primary btn-sm" onClick={() => showNotification(mn.notifications.saved, "success")}><i className="ti ti-check" /> {mn.admin.save}</button>
                  </div>
                  <div className="card">
                    <div className="card-header"><span className="card-title">School Info</span></div>
                    <div className="form-group"><label className="form-label">{mn.admin.schoolInfo}</label><input className="form-input" value="Greenwood Academy" readOnly /></div>
                    <div className="form-group"><label className="form-label">{mn.admin.lateThreshold}</label><input className="form-input" value="2025–2026" readOnly /></div>
                    <button className="btn btn-primary btn-sm" onClick={() => showNotification(mn.notifications.saved, "success")}><i className="ti ti-check" /> {mn.admin.save}</button>
                  </div>
                  <div className="card">
                    <div className="card-header"><span className="card-title">{mn.admin.addStudent}</span></div>
                    <div className="form-group"><label className="form-label">{mn.admin.studentName}</label><input type="text" className="form-input" value={newStudentName} placeholder={mn.admin.studentNamePlaceholder} onChange={(event) => setNewStudentName(event.target.value)} /></div>
                    <div className="form-group"><label className="form-label">{mn.admin.studentClass}</label><select className="form-input" value={newStudentClass} onChange={(event) => setNewStudentClass(event.target.value)}><option value="">{mn.admin.selectClass}</option>{classOptions}</select></div>
                    <button className="btn btn-primary btn-sm" onClick={addStudent}><i className="ti ti-user-plus" /> {mn.admin.addStudent}</button>
                  </div>
                </div>
              </div>
              <div id="admin-import" style={{ display: adminTab === "import" ? "block" : "none" }}>
                <div className="card">
                  <div className="card-header"><span className="card-title">{mn.admin.import} CSV/Excel</span></div>
                  <div className="import-zone" onClick={() => showNotification("File picker opened (demo)", "success")}>
                    <i className="ti ti-upload" style={{ fontSize: 32, color: "var(--text3)", marginBottom: 8, display: "block" }} />
                    <div style={{ fontSize: 14, color: "var(--text)" }}>Click to upload or drag & drop</div>
                    <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 4 }}>CSV, XLS, XLSX · Max 10MB</div>
                  </div>
                  <div style={{ marginTop: 12, fontSize: 12, color: "var(--text3)" }}>Expected columns: <span style={{ fontFamily: "DM Mono, monospace", color: "var(--text2)" }}>name, classroom_id, grade</span></div>
                </div>
              </div>
              <div id="admin-override" style={{ display: adminTab === "override" ? "block" : "none" }}>
                <div className="card">
                  <div className="card-header"><span className="card-title">Manual Attendance Override</span></div>
                  <table>
                    <thead><tr><th>Student</th><th>Class</th><th>Status</th><th>Change To</th></tr></thead>
                    <tbody id="override-table">
                      {overrideStatusRows.map((student) => (
                        <tr key={student.id}>
                          <td>{student.name}</td>
                          <td style={{ color: "var(--text3)" }}>{student.className}</td>
                          <td><span className={badgeClass(student.status)}>{statusLabel(student.status)}</span></td>
                          <td>
                            <select
                              onChange={(event) => overrideStatus(student.id, event.target.value)}
                              style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 6, padding: "4px 8px", color: "var(--text)", fontSize: 12, cursor: "pointer" }}
                            >
                              <option value="">Change...</option>
                              <option value="present">Present</option>
                              <option value="absent">Absent</option>
                              <option value="late">Late</option>
                              <option value="sick">Sick</option>
                              <option value="leave">In Leave</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className={`page ${currentPage === "reports" ? "active" : ""}`} id="page-reports">
              <div className="page-header">
                <div>
                  <div className="page-title">{mn.reports.title}</div>
                  <div className="page-sub">{mn.reports.monthly}</div>
                </div>
              </div>
              <div className="grid-2">
                <div className="card">
                  <div className="card-header"><span className="card-title">Monthly Overview</span></div>
                  <div style={{ position: "relative", height: 260, width: "100%" }}>
                    <canvas id="monthlyChart" ref={monthlyCanvasRef} role="img" aria-label="Monthly attendance rate bar chart showing percentage over the past 6 months" />
                  </div>
                </div>
                <div className="card">
                  <div className="card-header"><span className="card-title">Export Options</span></div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <button className="btn btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => showNotification(mn.notifications.saved, "success")}><i className="ti ti-file-text" /> {mn.reports.export} (PDF)</button>
                    <button className="btn btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => showNotification(mn.notifications.saved, "success")}><i className="ti ti-table" /> {mn.reports.export} (Excel)</button>
                    <button className="btn btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => showNotification(mn.notifications.saved, "success")}><i className="ti ti-csv" /> {mn.reports.export} (CSV)</button>
                    <button className="btn btn-ghost" style={{ justifyContent: "flex-start" }} onClick={() => showNotification(mn.notifications.updated, "success")}><i className="ti ti-chart-bar" /> Classroom Summary Report</button>
                  </div>
                </div>
              </div>
            </div>

            <div className={`page ${currentPage === "search" ? "active" : ""}`} id="page-search">
              <div className="page-header">
                <div>
                  <div className="page-title">Search Results</div>
                  <div className="page-sub" id="search-result-count">{searchPageTitle}</div>
                </div>
              </div>
              <div className="search-results">
                <table>
                  <thead>
                    <tr><th>Student</th><th>Classroom</th><th>Status</th><th>Arrival</th></tr>
                  </thead>
                  <tbody id="search-table">
                    {studentsBySearch.map((student) => (
                      <tr key={student.id} className="student-row">
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div className="avatar" style={{ background: statusBg(student.status), color: statusColor(student.status), width: 28, height: 28, fontSize: 11 }}>{student.name[0]}</div>
                            {student.name}
                          </div>
                        </td>
                        <td>{student.className}</td>
                        <td><span className={badgeClass(student.status)}>{statusLabel(student.status)}</span></td>
                        <td style={{ fontFamily: "DM Mono, monospace" }}>{student.arrivalTime || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`modal-overlay ${showAddStudent ? "show" : ""}`} id="modal-add-student">
        <div className="modal">
          <div className="modal-title">Add New Student</div>
          <div className="form-group"><label className="form-label">Full Name</label><input type="text" className="form-input" id="new-student-name" placeholder="e.g. Emma Johnson" value={newStudentName} onChange={(event) => setNewStudentName(event.target.value)} /></div>
          <div className="form-group"><label className="form-label">Classroom</label><select className="form-input" id="new-student-class" value={newStudentClass} onChange={(event) => setNewStudentClass(event.target.value)}><option value="">Select classroom...</option>{classOptions}</select></div>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setShowAddStudent(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={addStudent}>Add Student</button>
          </div>
        </div>
      </div>

      <div className={`modal-overlay ${showAddClass ? "show" : ""}`} id="modal-add-class">
        <div className="modal">
          <div className="modal-title">Add New Classroom</div>
          <div className="form-group"><label className="form-label">Class Name</label><input type="text" className="form-input" id="new-class-name" placeholder="e.g. Class 6B" value={newClassName} onChange={(event) => setNewClassName(event.target.value)} /></div>
          <div className="form-group"><label className="form-label">Grade</label><select className="form-input" id="new-class-grade" value={newClassGrade} onChange={(event) => setNewClassGrade(event.target.value)}><option>Grade 1</option><option>Grade 2</option><option>Grade 3</option><option>Grade 4</option><option>Grade 5</option><option>Grade 6</option><option>Grade 7</option><option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option></select></div>
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setShowAddClass(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={addClass}>Add Classroom</button>
          </div>
        </div>
      </div>

      <div className={`notification ${notif.visible ? "show" : ""} ${notif.type}`} id="notification">
        <i className="ti ti-check" id="notif-icon" style={{ fontSize: 18 }} />
        <span id="notif-msg">{notif.msg}</span>
      </div>

      <style jsx global>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        :root{--bg:#0f1117;--bg2:#161b27;--bg3:#1e2535;--bg4:#252d40;--border:#2a3348;--border2:#334166;--text:#e8eaf6;--text2:#8b95b3;--text3:#5a6480;--green:#22c55e;--green-bg:#0d2a1a;--green-border:#155c31;--red:#ef4444;--red-bg:#2a0d0d;--red-border:#5c1515;--yellow:#f59e0b;--yellow-bg:#2a1f0d;--yellow-border:#5c410b;--blue:#3b82f6;--blue-bg:#0d1a2a;--blue-border:#153358;--accent:#6366f1;--accent2:#818cf8;--radius:10px;--radius-lg:14px;--radius-xl:20px;}
        body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);min-height:100vh;font-size:14px;line-height:1.5}
        .app{display:flex;min-height:100vh}
        .sidebar{width:220px;min-width:220px;background:var(--bg2);border-right:1px solid var(--border);display:flex;flex-direction:column;padding:0}
        .logo{padding:20px 20px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px}
        .logo-icon{width:32px;height:32px;background:var(--accent);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:16px}
        .logo-text{font-size:15px;font-weight:600;letter-spacing:-.3px}
        .logo-sub{font-size:11px;color:var(--text3);font-family:'DM Mono',monospace}
        nav{flex:1;padding:12px 8px;overflow-y:auto}
        .nav-section{font-size:10px;font-weight:600;letter-spacing:.8px;color:var(--text3);padding:0 12px;margin:8px 0 4px;text-transform:uppercase}
        .nav-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;cursor:pointer;color:var(--text2);font-size:13px;font-weight:500;transition:all .15s;margin-bottom:1px}
        .nav-item:hover{background:var(--bg3);color:var(--text)}
        .nav-item.active{background:linear-gradient(135deg,rgba(99,102,241,.2),rgba(99,102,241,.1));color:var(--accent2);border:1px solid rgba(99,102,241,.2)}
        .sidebar-footer{padding:12px 8px;border-top:1px solid var(--border)}
        .main{flex:1;display:flex;flex-direction:column;overflow:hidden}
        .topbar{height:56px;background:var(--bg2);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 20px;gap:12px}
        .search-wrap{flex:1;max-width:480px;position:relative}
        .search-wrap i{position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text3);font-size:16px}
        .search-wrap input{width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:8px 12px 8px 36px;color:var(--text);font-size:13px;font-family:'DM Sans',sans-serif;outline:none;transition:border .15s}
        .search-wrap input::placeholder{color:var(--text3)}
        .search-wrap input:focus{border-color:var(--border2)}
        .topbar-right{display:flex;align-items:center;gap:8px;margin-left:auto}
        .deadline-badge{display:flex;align-items:center;gap:6px;background:var(--yellow-bg);border:1px solid var(--yellow-border);border-radius:6px;padding:5px 10px;font-size:12px;color:var(--yellow);font-family:'DM Mono',monospace}
        .btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:7px;border:none;cursor:pointer;font-size:13px;font-weight:500;font-family:'DM Sans',sans-serif;transition:all .15s}
        .btn-primary{background:var(--accent);color:#fff}.btn-primary:hover{background:#5254d4}
        .btn-ghost{background:transparent;color:var(--text2);border:1px solid var(--border)}.btn-ghost:hover{background:var(--bg3);color:var(--text)}
        .btn-sm{padding:5px 10px;font-size:12px}
        .btn-danger{background:var(--red-bg);color:var(--red);border:1px solid var(--red-border)}.btn-danger:hover{background:#3a1212}
        .btn-success{background:var(--green-bg);color:var(--green);border:1px solid var(--green-border)}.btn-success:hover{background:#0f3520}
        .content{flex:1;overflow-y:auto;padding:24px}
        .page{display:none}.page.active{display:block}
        .page-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}
        .page-title{font-size:20px;font-weight:600;letter-spacing:-.4px}
        .page-sub{font-size:13px;color:var(--text2);margin-top:2px}
        .stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px}
        .stat-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px}
        .stat-label{font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px;font-weight:600}
        .stat-value{font-size:28px;font-weight:600;margin:6px 0 2px;letter-spacing:-1px;font-family:'DM Mono',monospace}
        .stat-change{font-size:12px;color:var(--text3)}
        .stat-change.up{color:var(--green)}.stat-change.down{color:var(--red)}
        .grid-2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
        .card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px}
        .card-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}
        .card-title{font-size:13px;font-weight:600;color:var(--text2);text-transform:uppercase;letter-spacing:.5px}
        .badge{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:5px;font-size:11px;font-weight:600}
        .badge-present{background:var(--green-bg);color:var(--green);border:1px solid var(--green-border)}
        .badge-absent{background:var(--red-bg);color:var(--red);border:1px solid var(--red-border)}
        .badge-late{background:var(--yellow-bg);color:var(--yellow);border:1px solid var(--yellow-border)}
        .badge-sick{background:rgba(59,115,204,.12);color:var(--blue);border:1px solid rgba(59,115,204,.28)}
        .badge-leave{background:rgba(125,58,192,.12);color:var(--purple);border:1px solid rgba(125,58,192,.28)}
        .badge-pending{background:var(--bg3);color:var(--text3);border:1px solid var(--border)}
        table{width:100%;border-collapse:collapse}
        th{font-size:11px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;padding:8px 12px;text-align:left;border-bottom:1px solid var(--border)}
        td{padding:10px 12px;border-bottom:1px solid rgba(42,51,72,.5);font-size:13px;color:var(--text2)}
        tr:last-child td{border-bottom:none}
        tr:hover td{background:rgba(255,255,255,.02)}
        .student-row td:first-child{color:var(--text)}
        .progress-bar{height:6px;background:var(--bg3);border-radius:3px;overflow:hidden}
        .progress-fill{height:100%;border-radius:3px;transition:width .5s ease}
        .class-group{margin-bottom:18px}
        .class-group:last-child{margin-bottom:0}
        .class-group-header{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:10px 12px;font-size:12px;font-weight:700;color:var(--text);text-transform:none;cursor:pointer;transition:background .15s}
        .class-group-header:hover{background:rgba(255,255,255,.04)}
        .chevron{transition:transform .2s ease;font-size:11px;color:var(--text3)}
        .chevron.open{transform:rotate(90deg)}
        .class-row{margin-top:10px;margin-bottom:12px}
        .class-row:last-child{margin-bottom:0}
        .row-meta{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:6px;color:var(--text)}
        .row-meta span:last-child{color:var(--text3);font-family:'DM Mono',monospace}
        .class-card{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px;cursor:pointer;transition:all .2s;margin-bottom:10px}
        .class-card:hover{border-color:var(--border2);background:var(--bg3)}
        .class-name{font-size:15px;font-weight:600;margin-bottom:4px}
        .class-meta{font-size:12px;color:var(--text3);margin-bottom:12px}
        .class-stats{display:flex;gap:16px}
        .class-stat{display:flex;flex-direction:column;gap:2px}
        .class-stat-val{font-size:18px;font-weight:600;font-family:'DM Mono',monospace}
        .class-stat-lbl{font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.4px}
        .checkin-form{max-width:460px;margin:0 auto}
        .form-group{margin-bottom:16px}
        .form-label{display:block;font-size:12px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px}
        .form-input{width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:8px;padding:10px 14px;color:var(--text);font-size:14px;font-family:'DM Sans',sans-serif;outline:none;transition:border .15s}
        .form-input:focus{border-color:var(--accent)}
        .form-input::placeholder{color:var(--text3)}
        select.form-input option{background:var(--bg3)}
        .checkin-success{background:var(--green-bg);border:1px solid var(--green-border);border-radius:var(--radius-lg);padding:20px;text-align:center;display:none}
        .checkin-success.show{display:block}
        .avatar{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;flex-shrink:0}
        .search-results{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden}
        .search-empty{padding:40px;text-align:center;color:var(--text3)}
        .modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);display:none;align-items:center;justify-content:center;z-index:100;backdrop-filter:blur(4px)}
        .modal-overlay.show{display:flex}
        .modal{background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius-xl);padding:24px;min-width:380px;max-width:520px;width:90%}
        .modal-title{font-size:17px;font-weight:600;margin-bottom:20px}
        .modal-actions{display:flex;gap:8px;justify-content:flex-end;margin-top:20px}
        .attendance-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
        .dot-present{background:var(--green)}
        .dot-absent{background:var(--red)}
        .dot-late{background:var(--yellow)}
        .chip{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:20px;font-size:11px;font-weight:500}
        .timeline{display:flex;flex-direction:column;gap:8px;max-height:340px;overflow-y:auto;padding-right:6px}
        .timeline::-webkit-scrollbar{width:6px}
        .timeline::-webkit-scrollbar-thumb{background:rgba(255,255,255,.12);border-radius:999px}
        .timeline::-webkit-scrollbar-track{background:transparent}
        .timeline-item{display:flex;gap:12px;align-items:flex-start}
        .timeline-dot{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;margin-top:2px}
        .timeline-content{flex:1}
        .timeline-title{font-size:13px;font-weight:500;color:var(--text)}
        .timeline-time{font-size:11px;color:var(--text3);font-family:'DM Mono',monospace}
        .tabs{display:flex;gap:2px;background:var(--bg3);border-radius:9px;padding:3px;margin-bottom:18px}
        .tab{flex:1;text-align:center;padding:7px;border-radius:7px;cursor:pointer;font-size:13px;font-weight:500;color:var(--text2);transition:all .15s}
        .tab.active{background:var(--bg2);color:var(--text);border:1px solid var(--border)}
        .import-zone{border:2px dashed var(--border);border-radius:var(--radius-lg);padding:32px;text-align:center;cursor:pointer;transition:all .2s}
        .import-zone:hover{border-color:var(--accent);background:rgba(99,102,241,.05)}
        .notification{position:fixed;top:16px;right:16px;background:var(--bg2);border:1px solid var(--border);border-radius:var(--radius-lg);padding:14px 18px;font-size:13px;display:flex;align-items:center;gap:10px;z-index:200;box-shadow:0 8px 32px rgba(0,0,0,.4);transform:translateX(120%);transition:transform .3s ease;max-width:300px}
        .notification.show{transform:translateX(0)}
        .notification.success{border-color:var(--green-border);background:var(--green-bg)}
        .notification.warning{border-color:var(--yellow-border);background:var(--yellow-bg)}
        .qr-placeholder{width:160px;height:160px;background:var(--bg3);border-radius:8px;margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-size:60px}
        .inline-edit{cursor:pointer;border-bottom:1px dashed var(--border2);padding-bottom:1px}
        .legend{display:flex;gap:16px;font-size:12px;color:var(--text2);flex-wrap:wrap}
        .legend-item{display:flex;align-items:center;gap:6px}
        .legend-dot{width:10px;height:10px;border-radius:2px}
      `}</style>
    </>
  );
}

function statusColor(status) {
  return status === "present"
    ? "var(--green)"
    : status === "absent"
    ? "var(--red)"
    : status === "late"
    ? "var(--yellow)"
    : status === "sick"
    ? "var(--blue)"
    : "var(--purple)";
}

function statusBg(status) {
  return status === "present"
    ? "var(--green-bg)"
    : status === "absent"
    ? "var(--red-bg)"
    : status === "late"
    ? "var(--yellow-bg)"
    : status === "sick"
    ? "rgba(59,115,204,.12)"
    : "rgba(125,58,192,.12)";
}
