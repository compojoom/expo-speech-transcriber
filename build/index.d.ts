import type { MicrophonePermissionTypes, PermissionTypes } from './ExpoSpeechTranscriber.types';
export declare function recordRealTimeAndTranscribe(): Promise<void>;
export { default as ExpoSpeechTranscriberModule } from './ExpoSpeechTranscriberModule';
export * from './ExpoSpeechTranscriber.types';
export declare function transcribeAudioWithSFRecognizer(audioFilePath: string): Promise<string>;
export declare function stopListening(): void;
export declare function transcribeAudioWithAnalyzer(audioFilePath: string): Promise<string>;
export declare function requestPermissions(): Promise<PermissionTypes>;
export declare function requestMicrophonePermissions(): Promise<MicrophonePermissionTypes>;
export declare function isRecording(): boolean;
export declare function isAnalyzerAvailable(): boolean;
export declare function realtimeBufferTranscribe(buffer: number[] | Float32Array, sampleRate: number): Promise<void>;
export declare function stopBufferTranscription(): void;
export declare function useRealTimeTranscription(): {
    text: string;
    isFinal: boolean;
    error: string | null;
    isRecording: boolean;
};
//# sourceMappingURL=index.d.ts.map