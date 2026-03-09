import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/hooks/useLang";

interface Props {
  onTranscript: (text: string) => void;
}

export function VoiceRecorder({ onTranscript }: Props) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");
  const recognitionRef = useRef<any>(null);
  const { t, lang, dir } = useLang();

  const startRecording = useCallback(() => {
    setError("");
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError(t("voice.notSupported"));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === "ur" ? "ur-PK" : "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let final = "";
      let interim = "";
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript + " ";
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      setTranscript((final + interim).trim());
    };

    recognition.onerror = (event: any) => {
      setError(`Error: ${event.error}`);
      setIsRecording(false);
    };

    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
  }, [lang, t]);

  const stopRecording = useCallback(() => {
    recognitionRef.current?.stop();
    setIsRecording(false);
    if (transcript) onTranscript(transcript);
  }, [transcript, onTranscript]);

  return (
    <Card className={cn("transition-colors", isRecording && "border-primary")}>
      <CardContent className="flex flex-col items-center gap-4 p-6">
        <Button
          size="lg"
          variant={isRecording ? "destructive" : "default"}
          className="h-20 w-20 rounded-full"
          onClick={isRecording ? stopRecording : startRecording}
        >
          {isRecording ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
        </Button>
        <p className="text-sm text-muted-foreground">
          {isRecording ? t("voice.recording") : t("voice.pressToRecord")}
        </p>
        {transcript && (
          <div className="w-full rounded-md border bg-muted p-3 text-sm" dir={dir}>
            {transcript}
          </div>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
