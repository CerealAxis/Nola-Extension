export const PROTOCOL_VERSION = 1 as const

export type Translation = {
  targetLanguage: string
  text?: string
  /**
   * The prefix of `text` the engine has confirmed. It only grows and is never
   * rewritten, so a renderer can keep that part of a caption on screen while the
   * model is still changing the rest. Absent means nothing is confirmed yet.
   */
  stableText?: string
  state: 'pending' | 'complete' | 'failed'
  provider: string
  /** Compatibility boundary for engine/provider-defined codes; migrate to EngineErrorCode after wire codes stabilize. */
  errorCode?: string
}

export type CaptionSegment = {
  segmentId: string
  revision: number
  startedAtMs: number
  endedAtMs?: number
  sourceLanguage?: string
  speakerId?: string
  speakerNumber?: number
  speakerMetadataRevision?: number
  sourceText: string
  isFinal: boolean
  translations: Translation[]
}

export type AudioDevice = {
  deviceId: string
  name: string
  kind: 'systemOutput' | 'microphone' | 'processAudio'
  isDefault: boolean
}

type Envelope<TType extends string> = {
  protocolVersion: typeof PROTOCOL_VERSION
  type: TType
  requestId: string
}

export type EngineErrorCode =
  | 'invalidMessage'
  | 'sessionError'
  | 'unsupportedProtocol'
  | 'invalidConfiguration'
  | 'invalidCredential'
  | 'protocolValidationFailed'
  | 'sessionNotRunning'
  | 'sessionAlreadyRunning'
  | 'sessionInvalidStream'
  | 'sessionStaleEpoch'
  | 'sessionAudioOutOfOrder'
  | 'audioDeviceEnumerationFailed'
  | 'audioDeviceUnavailable'
  | 'audioDeviceDisconnected'
  | 'audioCaptureStartFailed'
  | 'audioBufferOverflow'
  | 'audioPlaybackUnavailable'
  | 'gatewayNotRunning'
  | 'modelNotLoaded'
  | 'modelMissing'
  | 'modelUnavailable'
  | 'modelLoadFailed'
  | 'modelDependencyMissing'
  | 'modelWeightsInvalid'
  | 'modelOutOfMemory'
  | 'cloudRecognitionCredentialMissing'
  | 'cloudRecognitionInsufficientBalance'
  | 'cloudRecognitionRateLimited'
  | 'recognitionNetworkUnavailable'
  | 'recognitionTimeout'
  | 'recognitionInvalidResponse'
  | 'recognitionClosed'
  | 'recognitionBufferOverflow'
  | 'vadUnavailable'
  | 'translationProviderUnavailable'
  | 'translationFailed'
  | 'translationRateLimited'
  | 'translationNetworkUnavailable'
  | 'translationTimeout'
  | 'glossaryUnsupported'
  | 'glossaryBudgetExceeded'
  | 'translationInvalidResponse'
  | 'translationUnsupportedLanguagePair'
  | 'resourceVerificationFailed'
  | 'resourceRemoveFailed'
  | 'resourceDiskSpaceInsufficient'
  | 'engineTransportUnavailable'
  | 'resourceUnavailable'
  | 'resourceNotFound'
  | 'resourceBusy'
  | 'resourceInUse'
  | 'networkUnavailable'
  | 'integrityCheckFailed'
  | 'installFailed'
  | 'lineTooLarge'
  | 's2sConfigurationMissing'
  | 's2sConnectionLost'
  | 'synthesisFailed'
  | 'playbackUnconfirmed'
  | 'internalError'

export type EngineEvent =
  | (Envelope<'sessionStopped'> & { sessionId: string })
  | (Envelope<'realtimePlayback'> & { sessionId: string; phase: 'waiting' | 'synthesizing' | 'playing' | 'idle' | 'failed'; waitingCount?: number; playbackJob?: { jobId: string; state: 'failed' | 'unknown' } })
  | (Envelope<'caption'> & { sessionId: string; segment: CaptionSegment; streamEpoch?: number; videoStartedAtMs?: number; videoEndedAtMs?: number })
  | (Envelope<'status'> & {
      code: 'idle' | 'starting' | 'ready' | 'listening' | 'paused' | 'stopping'
      details?: Record<string, unknown>
    })
  | (Envelope<'error'> & {
      code: EngineErrorCode
      recoverable: boolean
      details?: Record<string, unknown>
    })
