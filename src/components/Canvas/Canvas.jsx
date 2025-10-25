import * as React from "react";
import { ReactSketchCanvas } from "react-sketch-canvas";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ResultModal from "../ResultModal/ResultModal.jsx";
import SmartLoader from "../SmartLoader/SmartLoader.jsx";
import convertSvgToPng from "../utils/convertSvgToPng.js";
import arrow from "../../assets/right-arrow-svgrepo-com.svg";
import audioImage from "../../assets/audio-svgrepo-com.svg";
import { useTranslation, Trans } from "react-i18next";
import "./Canvas.css";


const style = {
  border: "3px solid rgb(184, 184, 184)",
};

const STATUS = {
  GOOD: "good",
  AVERAGE: "average",
  BAD: "bad",
  NOT_DONE: null,
};

export default function Canvas() {
  const location = useLocation();
  const navigate = useNavigate();
  const [letterImage, setLetterImage] = useState(null);
  const [nextLetter, setNextLetter] = useState(null);
  const [prevLetter, setPrevLetter] = useState(null);
  const [result, setResult] = useState(null);
  const [description, setDescription] = useState(null);
  const [advice, setAdvice] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState("processing");
  const canvasRef = useRef(null);
  const resultModalRef = useRef(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const [styles, setStyles] = useState({
    border: "3px solid rgb(184, 184, 184)",
  });

  console.log(advice);
  
  const { t, i18n } = useTranslation();

  const searchParams = new URLSearchParams(location.search);
  const sketchOrNot = searchParams.get("sketch") === "true";
  const letter = searchParams.get("letter");
  const language = searchParams.get("language");

  let sendButton = (
    <button
      disabled={isLoading}
      className="canvas-container-button"
      onClick={onSendCanvas}
    >
      <Trans i18nKey="canvasPage.sendButtonInactive">Відправити</Trans>
    </button>
  );
  let clearCanvasButton = (
    <button
      disabled={isLoading}
      className="canvas-container-button"
      onClick={() => {
        canvasRef.current.clearCanvas();
      }}
    >
      <Trans i18nKey="canvasPage.clearCanvasButton">Очистити</Trans>
    </button>
  );

  if (isLoading)
    sendButton = (
      <button
        disabled={isLoading}
        className="canvas-container-button"
        onClick={onSendCanvas}
      >
        <Trans i18nKey="canvasPage.sendButtonActive">Відправляємо...</Trans>
      </button>
    );
  useEffect(() => {
    if (sketchOrNot === null || letter === null || language === null) {
      if (sketchOrNot === null) {
        navigate(`/`);
      } else {
        navigate(`/select-language?sketch=${sketchOrNot}`);
      }
      return;
    }
    fetch("https://app-name122-e8df25743577.herokuapp.com/letter", {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({
        language: language,
        letter: letter,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const base64 = data.image; // e.g. base64 string WITHOUT prefix
        const mimeType = "image/svg+xml"; // change if it's PNG, JPEG, etc.

        // Convert base64 string to binary
        const byteCharacters = atob(base64);
        const byteNumbers = new Array(byteCharacters.length)
          .fill(0)
          .map((_, i) => byteCharacters.charCodeAt(i));
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: mimeType });

        const url = URL.createObjectURL(blob);
        setLetterImage(url);
        setLoading(false);
        setNextLetter(data.nextLetter);
        setPrevLetter(data.prevLetter);
      })
      .catch((e) => {
        console.error(e);
      });
  }, [letter, language, sketchOrNot, navigate]);

  const handleArrowClick = (direction) => {
    if (direction === "next") {
      canvasRef.current.clearCanvas();
      navigate(
        `/canvas?letter=${nextLetter}&language=${language}&sketch=${sketchOrNot}`,
      );
    } else if (direction === "prev") {
      canvasRef.current.clearCanvas();
      navigate(
        `/canvas?letter=${prevLetter}&language=${language}&sketch=${sketchOrNot}`,
      );
    }
  };

  function onSendCanvas() {
    setIsLoading(true);
    setLoadingStatus("processing");
    setStyles((prevStyles) => {
      return { ...prevStyles, pointerEvents: "none" };
    });
    
    canvasRef.current
      .exportImage("png")
      .then(async (data) => {
        setLoadingStatus("analyzing");
        const userPicture = data;
        const ethalonImage = await convertSvgToPng(letterImage);
        
        if (!ethalonImage) {
          console.error("Failed to convert SVG to PNG");
          setIsLoading(false);
          return;
        }
        
        const resp = await fetch(
          "https://app-name122-e8df25743577.herokuapp.com/sendImages",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: "Bearer " + token,
            },
            method: "POST",
            body: JSON.stringify({
              userImage: userPicture,
              ethalonImage: `data:image/png;base64,${ethalonImage}`,
              language: language,
              letter: letter,
            }),
          },
        );
        const response = await resp.json();
        if (response.message === "Not authenticated.") {
          alert("Not authenticated");
        } else if (response.message === "Token expired.") {
          alert("Token expired");
        }
          
        setResult(() => {
          const newValue = response.percents;
          setStyles(styles);
          setDescription(response.result.description);
          setAdvice(response.result.advice);
          resultModalRef.current.open();
          setIsLoading(false);
          setLoadingStatus("processing");
          return newValue;
        });
      })
      .catch((e) => {
        console.log(e);
        alert("Failed to process the canvas image. Please try again.");
        setIsLoading(false);
        setLoadingStatus("processing");
      });
  }

  return (
    <section className="canvas-container">
      <SmartLoader 
        isLoading={isLoading} 
        type="status"
        message="Аналізуємо ваш малюнок..." 
        status={loadingStatus}
      />
      <ResultModal
        ref={resultModalRef}
        result={result}
        advice={advice}
      />
      <nav>
        <div className="nav-button">
          <p style={{ fontWeight: "lighter" }}>{prevLetter}</p>
          <button disabled={isLoading} onClick={() => handleArrowClick("prev")}>
            <img
              src={arrow}
              alt="arrow"
              style={{ transform: "rotate(-90deg)" }}
            />
          </button>
        </div>
        <div className="nav-button">
          <p style={{ fontWeight: "bold", fontSize: "35px" }}>{letter}</p>
        </div>
        <div className="nav-button">
          <button disabled={isLoading} onClick={() => handleArrowClick("next")}>
            <img
              src={arrow}
              alt="arrow"
              style={{ transform: "rotate(90deg)" }}
            />
          </button>
          <p style={{ fontWeight: "lighter" }}>{nextLetter}</p>
        </div>
      </nav>
      {loading ? (
        <p>Loading...</p>
      ) : sketchOrNot ? (
        <ReactSketchCanvas
          style={styles}
          width="200px"
          height="200px"
          strokeWidth={7}
          strokeColor="gray"
          backgroundImage={letterImage}
          ref={canvasRef}
        />
      ) : (
        <ReactSketchCanvas
          style={styles}
          width="200px"
          height="200px"
          strokeWidth={7}
          strokeColor="gray"
          ref={canvasRef}
        />
      )}

      {sendButton}
      {clearCanvasButton}
    </section>
  );
}
