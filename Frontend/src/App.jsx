import { useState, useEffect } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from "axios";
import "./App.css";
function App() {
  const [code, setCode] = useState("");

  const [review, setReview] = useState(``);

  useEffect(() => {
    prism.highlightAll();
  },[]);

  async function reviewCode() {
    const response = await axios.post('http://localhost:5000/ai/get-response', { code })
    setReview(response.data)
  }

  return (
    <>
    <h1 className="flex text-blue-700 font-bold items-center justify-center rounded-2xl border-amber-400 "></h1>
      <main>
        
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={setCode}
              highlight={(code) =>
                prism.highlight(code, prism.languages.javascript)
              }
              padding={10}
              style={{
                fontFamily: '"Fira Code", "Consolas", "monospace"',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%",
              }}
            />
          </div>
          <div 
          onClick={reviewCode}
          className="review">Review</div>
        </div>
        <div className="right">
          <Markdown
            rehypePlugins={[rehypeHighlight]}
            
          >{review}</Markdown>
        </div>
      </main>
    </>
  );
}

export default App;
