// Reexport the native module. On web, it will be resolved to ExpoSpeechTranscriberModule.web.ts
// and on native platforms to ExpoSpeechTranscriberModule.ts
import ExpoSpeechTranscriberModule from './ExpoSpeechTranscriberModule';
import { useState, useEffect } from 'react';
export function recordRealTimeAndTranscribe() {
    return ExpoSpeechTranscriberModule.recordRealTimeAndTranscribe();
}
export { default as ExpoSpeechTranscriberModule } from './ExpoSpeechTranscriberModule';
export * from './ExpoSpeechTranscriber.types';
export function transcribeAudioWithSFRecognizer(audioFilePath) {
    return ExpoSpeechTranscriberModule.transcribeAudioWithSFRecognizer(audioFilePath);
}
export function stopListening() {
    return ExpoSpeechTranscriberModule.stopListening();
}
export function transcribeAudioWithAnalyzer(audioFilePath) {
    return ExpoSpeechTranscriberModule.transcribeAudioWithAnalyzer(audioFilePath);
}
export function requestPermissions() {
    return ExpoSpeechTranscriberModule.requestPermissions();
}
export function requestMicrophonePermissions() {
    return ExpoSpeechTranscriberModule.requestMicrophonePermissions();
}
export function isRecording() {
    return ExpoSpeechTranscriberModule.isRecording();
}
export function isAnalyzerAvailable() {
    return ExpoSpeechTranscriberModule.isAnalyzerAvailable();
}
export function realtimeBufferTranscribe(buffer, sampleRate) {
    const bufferArray = Array.isArray(buffer) ? buffer : Array.from(buffer);
    return ExpoSpeechTranscriberModule.realtimeBufferTranscribe(bufferArray, sampleRate);
}
export function stopBufferTranscription() {
    return ExpoSpeechTranscriberModule.stopBufferTranscription();
}
export function useRealTimeTranscription() {
    const [text, setText] = useState('');
    const [isFinal, setIsFinal] = useState(false);
    const [error, setError] = useState(null);
    const [isRecording, setIsRecording] = useState(false);
    useEffect(() => {
        const progressListener = ExpoSpeechTranscriberModule.addListener('onTranscriptionProgress', (payload) => {
            setText(payload.text);
            setIsFinal(payload.isFinal);
        });
        const errorListener = ExpoSpeechTranscriberModule.addListener('onTranscriptionError', (payload) => {
            setError(payload.error);
        });
        const interval = setInterval(() => {
            const newIsRecording = ExpoSpeechTranscriberModule.isRecording();
            setIsRecording(prev => (prev !== newIsRecording ? newIsRecording : prev));
        }, 100);
        return () => {
            clearInterval(interval);
            progressListener.remove();
            errorListener.remove();
        };
    }, []);
    useEffect(() => {
        if (isRecording) {
            setText('');
            setIsFinal(false);
            setError(null);
        }
    }, [isRecording]);
    return { text, isFinal, error, isRecording };
}
//# sourceMappingURL=index.js.map