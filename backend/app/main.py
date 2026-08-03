from fastapi import FastAPI

app = FastAPI(title="WhisperNet API")


@app.get("/")
def root():
    return {"message": "WhisperNet Backend Running 🚀"}