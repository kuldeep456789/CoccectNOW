declare module "simple-peer" {
  import { Duplex } from "stream";

  namespace Peer {
    interface Options {
      initiator?: boolean;
      channelConfig?: RTCDataChannelInit;
      channelName?: string;
      config?: RTCConfiguration;
      offerOptions?: RTCOfferOptions;
      answerOptions?: RTCAnswerOptions;
      sdpTransform?: (sdp: string) => string;
      stream?: MediaStream;
      streams?: MediaStream[];
      trickle?: boolean;
      allowHalfTrickle?: boolean;
      wrtc?: any;
      objectMode?: boolean;
    }

    interface SignalData {
      type?: string;
      sdp?: string;
      candidate?: any;
    }
  }

  class Peer extends Duplex {
    constructor(opts?: Peer.Options);
    signal(data: Peer.SignalData | string): void;
    send(data: any): void;
    destroy(err?: Error): void;
    readonly connected: boolean;
    address(): { port: number; family: string; address: string };
  }

  export = Peer;
  export type SignalData = Peer.SignalData;
}
