import React, { useState, useRef, useEffect } from "react";
import mammoth from "mammoth";

const NAVY = "#1F3864";
const ROYAL = "#0A2A66";
const GOLD = "#C9A96E";
const PAPER = "#F7F4EC";
const INK = "#2B2B2B";
const CREDIT = "Desarrollado por MSc Jenny Ordoñez";
const SEAL = "data:image/png;base64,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";
const CODE_MAP = {"SD-2ATD": "MSc Jenny Ordoñez", "SD-2CFE": "Docente 02", "SD-2FMD": "Docente 03", "SD-37TB": "Docente 04", "SD-39QK": "Docente 05", "SD-3M59": "Docente 06", "SD-3T2V": "Docente 07", "SD-3UA2": "Docente 08", "SD-3XFX": "Docente 09", "SD-458B": "Docente 10", "SD-4HSH": "Docente 11", "SD-538P": "Docente 12", "SD-5VXT": "Docente 13", "SD-6M7D": "Docente 14", "SD-6NYA": "Docente 15", "SD-6PPB": "Docente 16", "SD-6PXG": "Docente 17", "SD-6PZ3": "Docente 18", "SD-6XD6": "Docente 19", "SD-77UZ": "Docente 20", "SD-7VT7": "Docente 21", "SD-7YFV": "Docente 22", "SD-7YXJ": "Docente 23", "SD-8HVQ": "Docente 24", "SD-A3Q3": "Docente 25", "SD-AQWJ": "Docente 26", "SD-AR42": "Docente 27", "SD-AWE4": "Docente 28", "SD-BSJE": "Docente 29", "SD-C2NK": "Docente 30", "SD-C5WS": "Docente 31", "SD-C76N": "Docente 32", "SD-CCGF": "Docente 33", "SD-CP5J": "Docente 34", "SD-DFBF": "Docente 35", "SD-DZXC": "Docente 36", "SD-E28C": "Docente 37", "SD-E94H": "Docente 38", "SD-ERHU": "Docente 39", "SD-EXM7": "Docente 40", "SD-EZ75": "Docente 41", "SD-FACH": "Docente 42", "SD-FEDA": "Docente 43", "SD-GJET": "Docente 44", "SD-GM36": "Docente 45", "SD-GM5X": "Docente 46", "SD-H3BN": "Docente 47", "SD-H4JP": "Docente 48", "SD-HA5X": "Docente 49", "SD-HDWD": "Docente 50", "SD-J45A": "Docente 51", "SD-J4SB": "Docente 52", "SD-J5U9": "Docente 53", "SD-JYR5": "Docente 54", "SD-K65E": "Docente 55", "SD-KQBA": "Docente 56", "SD-KUSH": "Docente 57", "SD-M3R6": "Docente 58", "SD-MFWN": "Docente 59", "SD-MSKF": "Docente 60", "SD-MW3J": "Docente 61", "SD-NESR": "Docente 62", "SD-NN3S": "Docente 63", "SD-NRFU": "Docente 64", "SD-PDNN": "Docente 65", "SD-PDNS": "Docente 66", "SD-PTWF": "Docente 67", "SD-QJKP": "Docente 68", "SD-QMRS": "Docente 69", "SD-R79V": "Docente 70", "SD-RASP": "Docente 71", "SD-RDG5": "Docente 72", "SD-RETP": "Docente 73", "SD-RJTD": "Docente 74", "SD-RRWA": "Docente 75", "SD-SAK5": "Docente 76", "SD-SJXP": "Docente 77", "SD-SKCV": "Docente 78", "SD-SQ2V": "Docente 79", "SD-T2MW": "Docente 80", "SD-UA4C": "Docente 81", "SD-UBYB": "Docente 82", "SD-UVJT": "Docente 83", "SD-UZRC": "Docente 84", "SD-UZW7": "Docente 85", "SD-VBCU": "Docente 86", "SD-VD56": "Docente 87", "SD-VD5G": "Docente 88", "SD-VPHX": "Docente 89", "SD-W2ZT": "Docente 90", "SD-WHAU": "Docente 91", "SD-WQG6": "Docente 92", "SD-WV3S": "Docente 93", "SD-WYHR": "Docente 94", "SD-XUCM": "Docente 95", "SD-XWGV": "Docente 96", "SD-YJFP": "Docente 97", "SD-YNUS": "Docente 98", "SD-Z4HJ": "Docente 99", "SD-ZSHZ": "Docente 100"};

async function callClaude(messages, system) {
  const body = { model: "claude-sonnet-4-6", max_tokens: 1000, messages };
  if (system) body.system = system;
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (data && data.error) throw new Error(data.error.message || "Error de la IA");
  if (!data || !data.content) throw new Error("La IA no respondió");
  return data.content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
}

function readAsBase64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result.split(",")[1]);
    r.onerror = () => reject(new Error("No se pudo leer el archivo"));
    r.readAsDataURL(file);
  });
}

async function fileToContent(file, promptText) {
  const name = file.name.toLowerCase();
  if (file.type.startsWith("image/")) {
    const data = await readAsBase64(file);
    return [
      { type: "image", source: { type: "base64", media_type: file.type, data } },
      { type: "text", text: promptText },
    ];
  }
  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    const data = await readAsBase64(file);
    return [
      { type: "document", source: { type: "base64", media_type: "application/pdf", data } },
      { type: "text", text: promptText },
    ];
  }
  if (name.endsWith(".docx")) {
    const arrayBuffer = await file.arrayBuffer();
    const r = await mammoth.extractRawText({ arrayBuffer });
    return [{ type: "text", text: promptText + "\n\nMATERIAL:\n" + r.value }];
  }
  const text = await file.text();
  return [{ type: "text", text: promptText + "\n\nMATERIAL:\n" + text }];
}

const EXTRACT_PROMPT =
  "Eres una tutora. Lee este material de clase y extrae APUNTES CLAVE en español: conceptos, definiciones, fórmulas y datos importantes que el estudiante debe dominar. Ordenado y claro. Máximo 500 palabras.";

function Drop({ id, onPick, hint }) {
  return (
    <label htmlFor={id} className="block rounded-xl p-6 text-center cursor-pointer mb-3" style={{ border: "2px dashed " + GOLD, background: PAPER }}>
      <p className="text-sm" style={{ color: NAVY }}>Toca para elegir archivos</p>
      <p className="text-xs mt-1" style={{ color: "#888" }}>{hint}</p>
      <input id={id} type="file" multiple onChange={onPick} style={{ position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0,0,0,0)", border: 0 }} />
    </label>
  );
}

function FileList({ list, onRemove }) {
  if (!list.length) return null;
  return (
    <div className="mb-4 space-y-2">
      {list.map((f, i) => (
        <div key={i} className="flex items-center justify-between px-3 py-2 rounded-lg text-sm" style={{ background: PAPER }}>
          <span className="truncate" style={{ color: INK }}>{f.name}</span>
          <button onClick={() => onRemove(i)} className="text-xs" style={{ color: "#9A3B2E" }}>Quitar</button>
        </div>
      ))}
    </div>
  );
}

function BackBtn({ onClick }) {
  return <button onClick={onClick} className="text-sm mb-4" style={{ color: NAVY }}>&larr; Volver</button>;
}

class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) {
      return (
        <div style={{ background: PAPER, minHeight: "100vh" }} className="flex items-center justify-center p-6">
          <div className="bg-white rounded-2xl p-6 max-w-md text-center" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.1)" }}>
            <p className="font-serif text-lg mb-2" style={{ color: NAVY }}>Se interrumpió la app</p>
            <p className="text-sm mb-4" style={{ color: "#9A3B2E" }}>{String(this.state.err.message || this.state.err)}</p>
            <button onClick={() => this.setState({ err: null })} className="px-4 py-2 rounded-lg text-white" style={{ background: NAVY }}>Reintentar</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function RefuerzoIA() {
  const [screen, setScreen] = useState("role");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");

  const [codeInput, setCodeInput] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [parcialName, setParcialName] = useState("");
  const [officialNotes, setOfficialNotes] = useState("");
  const [parcialCode, setParcialCode] = useState("");

  const [teacherFiles, setTeacherFiles] = useState([]);

  const [studentName, setStudentName] = useState("");
  const [studentFiles, setStudentFiles] = useState([]);
  const [studentNotes, setStudentNotes] = useState("");

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [chatBusy, setChatBusy] = useState(false);
  const chatEndRef = useRef(null);

  const [numQ, setNumQ] = useState(8);
  const [quiz, setQuiz] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const [tabSwitches, setTabSwitches] = useState(0);

  useEffect(() => { if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: "smooth" }); }, [messages]);
  useEffect(() => {
    function onHide() { if (screen === "quiz" && document.hidden) setTabSwitches((n) => n + 1); }
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, [screen]);

  const combinedNotes = officialNotes + (studentNotes ? "\n\nAPUNTES DE LA ESTUDIANTE:\n" + studentNotes : "");
  function go(s) { setError(""); setScreen(s); }

  async function ingest(fileList, label) {
    let combined = "";
    const skipped = [];
    for (let i = 0; i < fileList.length; i++) {
      setLoadingMsg(label + " " + (i + 1) + " de " + fileList.length + ": " + fileList[i].name);
      try {
        const content = await fileToContent(fileList[i], EXTRACT_PROMPT);
        const notes = await callClaude([{ role: "user", content }]);
        combined += "\n\n### " + fileList[i].name + "\n" + notes;
      } catch (e) {
        skipped.push(fileList[i].name + " (" + (e.message || "error") + ")");
      }
    }
    return { combined, skipped };
  }

  function checkCode() {
    let c = codeInput.trim().toUpperCase().replace(/\s/g, "");
    if (!CODE_MAP[c] && CODE_MAP["SD-" + c]) c = "SD-" + c;
    if (CODE_MAP[c]) { setTeacherName(CODE_MAP[c]); setCodeInput(""); go("docente"); }
    else setError("Código no válido. Verifícalo con la coordinación.");
  }

  async function buildParcial() {
    if (!parcialName.trim()) return setError("Ponle un nombre al parcial.");
    if (teacherFiles.length === 0) return setError("Sube el material oficial del parcial.");
    setError(""); setLoading(true);
    try {
      const { combined, skipped } = await ingest(teacherFiles, "Leyendo material");
      if (!combined.trim()) { setLoading(false); return setError("No pude leer ningún archivo. Detalle: " + (skipped.join(" | ") || "desconocido")); }
      setOfficialNotes(combined);
      setParcialCode(Math.random().toString(36).slice(2, 6).toUpperCase());
      setScreen("docenteReady");
      if (skipped.length) setError("Aviso: no se leyeron algunos archivos: " + skipped.join(" | "));
    } catch (e) {
      setError("Algo falló: " + (e.message || "intenta de nuevo"));
    } finally { setLoading(false); }
  }

  async function addStudentMaterial() {
    setError("");
    if (studentFiles.length === 0) { enterStudy(); return; }
    setLoading(true);
    try {
      const { combined, skipped } = await ingest(studentFiles, "Leyendo tus apuntes");
      setStudentNotes(combined);
      enterStudy();
      if (skipped.length) setError("Algunos apuntes no se leyeron: " + skipped.join(" | "));
    } catch (e) {
      setError("No pude leer tus apuntes, pero puedes estudiar con el material oficial.");
      enterStudy();
    } finally { setLoading(false); }
  }

  function enterStudy() {
    const nm = studentName.trim() ? " " + studentName.trim() : "";
    setMessages([{ role: "assistant", text: "¡Hola" + nm + "! Ya tengo el material de \"" + (parcialName || "este parcial") + "\". Pregúntame lo que quieras repasar, o pídeme un resumen. Cuando estés lista, toma la prueba." }]);
    setScreen("study");
  }

  async function sendMessage(text) {
    const content = text ?? input;
    if (!content.trim() || chatBusy) return;
    const newMsgs = [...messages, { role: "user", text: content }];
    setMessages(newMsgs); setInput(""); setChatBusy(true);
    try {
      const system = "Eres una tutora amable y clara para una estudiante de secundaria en Ecuador. Responde SIEMPRE en español, sencillo y con ejemplos. Básate SOLO en estos apuntes. Si algo no está, dilo con honestidad.\n\nAPUNTES:\n" + combinedNotes;
      const apiMsgs = newMsgs.map((m) => ({ role: m.role, content: m.text }));
      const reply = await callClaude(apiMsgs, system);
      setMessages((p) => [...p, { role: "assistant", text: reply }]);
    } catch (e) {
      setMessages((p) => [...p, { role: "assistant", text: "Ups: " + (e.message || "algo falló") + ". Intenta de nuevo." }]);
    } finally { setChatBusy(false); }
  }

  async function startQuiz() {
    setError(""); setLoading(true); setLoadingMsg("Preparando tu prueba…");
    try {
      const system = "Generas evaluaciones escolares en español basadas en estos apuntes. Responde ÚNICAMENTE con JSON válido, sin markdown.\n\nAPUNTES:\n" + combinedNotes;
      const prompt = "Genera " + numQ + " preguntas de opción múltiple de dificultad media que cubran distintos temas de los apuntes. 4 opciones, una sola correcta, explicación de 1 frase. Formato exacto:\n[{\"pregunta\":\"...\",\"opciones\":[\"...\",\"...\",\"...\",\"...\"],\"correcta\":0,\"explicacion\":\"...\"}]";
      const raw = await callClaude([{ role: "user", content: prompt }], system);
      const clean = raw.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(clean);
      const valid = (Array.isArray(parsed) ? parsed : []).filter((q) => q && typeof q.pregunta === "string" && Array.isArray(q.opciones) && q.opciones.length >= 2 && Number.isInteger(q.correcta) && q.correcta < q.opciones.length);
      if (!valid.length) throw new Error("La prueba llegó en un formato inesperado");
      setQuiz(valid); setQIndex(0); setAnswers([]); setPicked(null); setTabSwitches(0);
      setScreen("quiz");
    } catch (e) {
      setError("No pude generar la prueba: " + (e.message || "intenta de nuevo"));
    } finally { setLoading(false); }
  }

  function answerCurrent() {
    if (picked === null) return;
    const newAns = [...answers, picked];
    setAnswers(newAns); setPicked(null);
    if (qIndex + 1 < quiz.length) setQIndex(qIndex + 1); else setScreen("result");
  }

  function resetAll() {
    setScreen("role"); setError(""); setCodeInput(""); setTeacherName(""); setParcialName(""); setOfficialNotes(""); setParcialCode("");
    setTeacherFiles([]); setStudentName(""); setStudentFiles([]); setStudentNotes("");
    setMessages([]); setQuiz([]); setAnswers([]); setQIndex(0); setPicked(null);
  }

  const correctCount = answers.filter((a, i) => quiz[i] && a === quiz[i].correcta).length;
  const score10 = quiz.length ? Math.round((correctCount / quiz.length) * 10 * 10) / 10 : 0;

  return (
    <div style={{ background: PAPER, color: INK, minHeight: "100vh" }} className="w-full">
      <div className="max-w-2xl mx-auto px-5 py-6">
        <div className="flex items-center gap-3 mb-5 cursor-pointer" onClick={resetAll}>
          <img src={SEAL} alt="Escudo Santa Dorotea" style={{ width: 40, height: 46 }} />
          <div>
            <h1 className="text-xl font-serif leading-tight" style={{ color: NAVY }}>Refuerzo con IA</h1>
            <p className="text-xs" style={{ color: GOLD }}>U.E. Santa Dorotea · Quito</p>
          </div>
        </div>

        {error && <div className="mb-4 px-4 py-3 rounded-lg text-sm" style={{ background: "#FBE9E7", color: "#9A3B2E" }}>{error}</div>}

        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-10 h-10 rounded-full animate-spin mb-4" style={{ border: "3px solid " + GOLD, borderTopColor: "transparent" }} />
            <p className="text-center px-6" style={{ color: NAVY }}>{loadingMsg}</p>
          </div>
        )}

        {screen === "role" && !loading && (
          <div>
            <div className="rounded-2xl p-8 text-center mb-5" style={{ background: "linear-gradient(140deg," + NAVY + "," + ROYAL + ")" }}>
              <div className="mx-auto mb-3 rounded-full flex items-center justify-center" style={{ width: 96, height: 96, background: "#fff", boxShadow: "0 4px 14px rgba(0,0,0,0.2)" }}>
                <img src={SEAL} alt="Escudo Santa Dorotea" style={{ width: 62, height: 72 }} />
              </div>
              <h2 className="font-serif text-white text-lg leading-tight">Unidad Educativa Santa Dorotea</h2>
              <p className="text-sm mb-3" style={{ color: GOLD }}>Refuerzo Pedagógico con Inteligencia Artificial</p>
              <div className="inline-block px-4 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.12)" }}>
                <p className="text-xs text-white" style={{ letterSpacing: "0.5px" }}>{CREDIT}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div onClick={() => go("docenteAuth")} className="bg-white rounded-2xl p-6 cursor-pointer" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)", borderLeft: "5px solid " + NAVY }}>
                <h3 className="text-lg font-serif mb-1" style={{ color: NAVY }}>Soy docente 🔒</h3>
                <p className="text-sm" style={{ color: "#666" }}>Ingreso con mi código, cargo el material del parcial y lo comparto con mis estudiantes.</p>
              </div>
              <div onClick={() => go("studentStart")} className="bg-white rounded-2xl p-6 cursor-pointer" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)", borderLeft: "5px solid " + GOLD }}>
                <h3 className="text-lg font-serif mb-1" style={{ color: NAVY }}>Soy estudiante</h3>
                <p className="text-sm" style={{ color: "#666" }}>Estudio el parcial con la tutora, sumo mis apuntes y rindo la prueba.</p>
              </div>
            </div>
          </div>
        )}

        {screen === "docenteAuth" && !loading && (
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)" }}>
            <BackBtn onClick={() => go("role")} />
            <label className="block text-sm font-medium mb-1" style={{ color: NAVY }}>Código de docente</label>
            <p className="text-xs mb-2" style={{ color: "#888" }}>Cada docente tiene un código único (ej. SD-XXXX).</p>
            <input value={codeInput} onChange={(e) => setCodeInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && checkCode()} placeholder="SD-XXXX" className="w-full px-3 py-2 rounded-lg mb-4 outline-none" style={{ border: "1px solid #ddd", textTransform: "uppercase" }} />
            <button onClick={checkCode} className="w-full py-3 rounded-lg font-medium text-white" style={{ background: NAVY }}>Entrar</button>
          </div>
        )}

        {screen === "docente" && !loading && (
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)" }}>
            <BackBtn onClick={() => go("role")} />
            <div className="rounded-lg px-3 py-2 mb-4 text-sm" style={{ background: PAPER, color: NAVY }}>Docente: <strong>{teacherName}</strong></div>
            <label className="block text-sm font-medium mb-1" style={{ color: NAVY }}>Nombre del parcial</label>
            <input value={parcialName} onChange={(e) => setParcialName(e.target.value)} placeholder="Ej. Parcial 1 · Educación Financiera 9no" className="w-full px-3 py-2 rounded-lg mb-4 outline-none" style={{ border: "1px solid #ddd" }} />
            <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>Material oficial del parcial</label>
            <Drop id="teacherInput" hint="Todo lo que quieras: PDFs, Word, fotos. Se leen uno por uno." onPick={(e) => { setTeacherFiles((p) => [...p, ...Array.from(e.target.files || [])]); setError(""); }} />
            <FileList list={teacherFiles} onRemove={(i) => setTeacherFiles((p) => p.filter((_, x) => x !== i))} />
            <button onClick={buildParcial} className="w-full py-3 rounded-lg font-medium text-white" style={{ background: NAVY }}>Construir paquete de estudio</button>
          </div>
        )}

        {screen === "docenteReady" && !loading && (
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)" }}>
            <BackBtn onClick={() => go("docente")} />
            <h2 className="text-lg font-serif mb-1" style={{ color: NAVY }}>Paquete listo ✓</h2>
            <p className="text-sm mb-4" style={{ color: "#666" }}>"{parcialName}" quedó listo. Comparte el enlace de la app y este código con tus estudiantes.</p>
            <div className="rounded-xl p-4 mb-4 text-center" style={{ background: PAPER }}>
              <p className="text-xs" style={{ color: "#888" }}>Código del parcial</p>
              <p className="text-2xl font-bold tracking-widest" style={{ color: NAVY }}>{parcialCode}</p>
              <p className="text-xs mt-1" style={{ color: "#888" }}>(En la versión final, las estudiantes ingresan este código para cargar el parcial)</p>
            </div>
            <details className="mb-4">
              <summary className="text-sm cursor-pointer" style={{ color: NAVY }}>Ver los apuntes que extrajo la IA</summary>
              <div className="mt-2 text-xs whitespace-pre-wrap rounded-lg p-3" style={{ background: PAPER, color: INK, maxHeight: 220, overflowY: "auto" }}>{officialNotes}</div>
            </details>
            <button onClick={() => go("studentStart")} className="w-full py-3 rounded-lg font-medium text-white mb-2" style={{ background: GOLD }}>Probar como estudiante</button>
            <button onClick={() => go("docente")} className="w-full py-2 rounded-lg text-sm" style={{ border: "1px solid #ddd", color: NAVY }}>Agregar más material</button>
          </div>
        )}

        {screen === "studentStart" && !loading && (
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)" }}>
            <BackBtn onClick={() => go("role")} />
            {officialNotes ? (
              <div className="rounded-lg p-3 mb-4 text-sm" style={{ background: PAPER, color: NAVY }}>📚 Parcial cargado: <strong>{parcialName}</strong></div>
            ) : (
              <div className="rounded-lg p-3 mb-4 text-sm" style={{ background: "#FFF7E6", color: "#8A6D1B" }}>En esta demo no hay un parcial oficial cargado. Puedes entrar como docente para crear uno, o subir tus propios apuntes aquí abajo.</div>
            )}
            <label className="block text-sm font-medium mb-1" style={{ color: NAVY }}>Tu nombre (opcional)</label>
            <input value={studentName} onChange={(e) => setStudentName(e.target.value)} placeholder="Nombre y apellido" className="w-full px-3 py-2 rounded-lg mb-4 outline-none" style={{ border: "1px solid #ddd" }} />
            <label className="block text-sm font-medium mb-2" style={{ color: NAVY }}>Tus apuntes (opcional)</label>
            <Drop id="studentInput" hint="Suma fotos de tu cuaderno o tus resúmenes" onPick={(e) => { setStudentFiles((p) => [...p, ...Array.from(e.target.files || [])]); setError(""); }} />
            <FileList list={studentFiles} onRemove={(i) => setStudentFiles((p) => p.filter((_, x) => x !== i))} />
            <button onClick={addStudentMaterial} className="w-full py-3 rounded-lg font-medium text-white" style={{ background: NAVY }}>Empezar a estudiar</button>
          </div>
        )}

        {screen === "study" && !loading && (
          <div>
            <BackBtn onClick={() => go("studentStart")} />
            <div className="bg-white rounded-2xl p-4 mb-3" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)", height: 340, overflowY: "auto" }}>
              {messages.map((m, i) => (
                <div key={i} className={"mb-3 flex " + (m.role === "user" ? "justify-end" : "justify-start")}>
                  <div className="max-w-xs px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap" style={m.role === "user" ? { background: NAVY, color: "#fff" } : { background: PAPER, color: INK }}>{m.text}</div>
                </div>
              ))}
              {chatBusy && <div className="text-xs" style={{ color: GOLD }}>La tutora está escribiendo…</div>}
              <div ref={chatEndRef} />
            </div>
            <div className="flex gap-2 mb-3">
              <button onClick={() => sendMessage("Hazme un resumen sencillo del parcial en 6 puntos.")} className="text-xs px-3 py-2 rounded-lg" style={{ border: "1px solid " + GOLD, color: NAVY }} disabled={chatBusy}>Resumen del parcial</button>
              <button onClick={() => sendMessage("Hazme 4 preguntas cortas de práctica con sus respuestas.")} className="text-xs px-3 py-2 rounded-lg" style={{ border: "1px solid " + GOLD, color: NAVY }} disabled={chatBusy}>Preguntas de práctica</button>
            </div>
            <div className="flex gap-2 mb-4">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="Escribe tu pregunta…" className="flex-1 px-3 py-2 rounded-lg outline-none" style={{ border: "1px solid #ddd" }} disabled={chatBusy} />
              <button onClick={() => sendMessage()} className="px-4 py-2 rounded-lg text-white" style={{ background: GOLD }} disabled={chatBusy}>Enviar</button>
            </div>
            <div className="bg-white rounded-2xl p-4" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)" }}>
              <p className="text-sm mb-2" style={{ color: NAVY }}>¿Lista para la prueba?</p>
              <div className="flex items-center gap-3">
                <span className="text-xs" style={{ color: "#888" }}>Preguntas:</span>
                {[8, 10, 15].map((n) => (
                  <button key={n} onClick={() => setNumQ(n)} className="px-3 py-1 rounded-lg text-sm" style={numQ === n ? { background: NAVY, color: "#fff" } : { border: "1px solid #ddd", color: INK }}>{n}</button>
                ))}
                <button onClick={startQuiz} className="ml-auto px-4 py-2 rounded-lg text-white font-medium" style={{ background: NAVY }}>Tomar la prueba</button>
              </div>
            </div>
          </div>
        )}

        {screen === "quiz" && !loading && quiz[qIndex] && (
          <div className="bg-white rounded-2xl p-6" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)" }}>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-medium" style={{ color: GOLD }}>Pregunta {qIndex + 1} de {quiz.length}</span>
              <span className="text-xs" style={{ color: "#bbb" }}>Sin regresar</span>
            </div>
            <div className="h-1 rounded-full mb-5" style={{ background: "#eee" }}>
              <div className="h-1 rounded-full" style={{ background: NAVY, width: ((qIndex) / quiz.length) * 100 + "%" }} />
            </div>
            <p className="text-base font-medium mb-4" style={{ color: INK }}>{quiz[qIndex].pregunta}</p>
            <div className="space-y-2 mb-6">
              {quiz[qIndex].opciones.map((op, i) => (
                <button key={i} onClick={() => setPicked(i)} className="w-full text-left px-4 py-3 rounded-lg text-sm" style={picked === i ? { background: NAVY, color: "#fff" } : { border: "1px solid #ddd", color: INK, background: "#fff" }}>{String.fromCharCode(65 + i)}. {op}</button>
              ))}
            </div>
            <button onClick={answerCurrent} className="w-full py-3 rounded-lg font-medium text-white" style={{ background: picked === null ? "#bbb" : GOLD }} disabled={picked === null}>{qIndex + 1 < quiz.length ? "Siguiente" : "Terminar y ver mi nota"}</button>
          </div>
        )}

        {screen === "result" && !loading && (
          <div>
            <div className="rounded-2xl p-8 text-center mb-4" style={{ background: "#fff", border: "3px solid " + GOLD, boxShadow: "0 4px 20px rgba(31,56,100,0.12)" }}>
              <img src={SEAL} alt="Escudo" style={{ width: 44, height: 51, margin: "0 auto 6px" }} />
              <p className="text-xs tracking-widest mb-1" style={{ color: GOLD }}>FICHA DE CALIFICACIÓN</p>
              <h2 className="text-xl font-serif mb-4" style={{ color: NAVY }}>{parcialName || "Refuerzo del parcial"}</h2>
              <div className="mx-auto w-32 h-32 rounded-full flex flex-col items-center justify-center mb-4" style={{ background: NAVY }}>
                <span className="text-4xl font-bold text-white">{score10}</span>
                <span className="text-xs text-white" style={{ opacity: 0.8 }}>sobre 10</span>
              </div>
              <p className="text-sm mb-1" style={{ color: INK }}><strong>{studentName.trim() || "Estudiante"}</strong></p>
              <p className="text-sm" style={{ color: "#666" }}>{correctCount} de {quiz.length} correctas · {new Date().toLocaleDateString("es-EC")}</p>
              {tabSwitches > 0 && <p className="text-xs mt-2" style={{ color: "#9A3B2E" }}>Salió de la prueba {tabSwitches} {tabSwitches === 1 ? "vez" : "veces"}</p>}
              <div className="mt-5 pt-4" style={{ borderTop: "1px dashed #ddd" }}>
                <p className="text-xs" style={{ color: GOLD }}>📸 Toma una captura de esta ficha y envíala a tu docente</p>
              </div>
            </div>
            <details className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: "0 2px 12px rgba(31,56,100,0.08)" }}>
              <summary className="text-sm font-medium cursor-pointer" style={{ color: NAVY }}>Revisar respuestas</summary>
              <div className="mt-3 space-y-3">
                {quiz.map((q, i) => {
                  const ok = answers[i] === q.correcta;
                  return (
                    <div key={i} className="text-sm">
                      <p style={{ color: INK }}><strong>{i + 1}.</strong> {q.pregunta}</p>
                      <p style={{ color: ok ? "#2E7D32" : "#9A3B2E" }}>Tu respuesta: {String.fromCharCode(65 + answers[i])}. {q.opciones[answers[i]]} {ok ? "✓" : "✗"}</p>
                      {!ok && <p style={{ color: "#2E7D32" }}>Correcta: {String.fromCharCode(65 + q.correcta)}. {q.opciones[q.correcta]}</p>}
                      <p className="text-xs" style={{ color: "#888" }}>{q.explicacion}</p>
                    </div>
                  );
                })}
              </div>
            </details>
            <button onClick={resetAll} className="w-full py-3 rounded-lg font-medium" style={{ border: "2px solid " + NAVY, color: NAVY }}>Volver al inicio</button>
          </div>
        )}

        <div className="text-center mt-8 pt-4" style={{ borderTop: "1px solid #e5e0d5" }}>
          <p className="text-xs font-medium" style={{ color: NAVY }}>{CREDIT}</p>
          <p style={{ fontSize: 10, color: "#aaa" }}>Unidad Educativa Santa Dorotea · Quito · © 2026</p>
        </div>
      </div>
    </div>
  );
}

export default function Root() {
  return (
    <ErrorBoundary>
      <RefuerzoIA />
    </ErrorBoundary>
  );
}
