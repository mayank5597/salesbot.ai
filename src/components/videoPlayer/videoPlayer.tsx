import { useSelector } from "react-redux";
import ReactPlayer from "react-player";
import styles from "./videoPlayer.module.scss";

const VideoPlayer = ({ url, mute }: { url: string; mute: boolean }) => {
  return (
    <div className={styles.video_background}>
      <ReactPlayer
        url={`${url}`}
        playing
        loop
        muted={mute}
        width="100%"
        height="100%"
        style={{ position: "absolute", top: 0, left: 0 }}
        className={styles.videoPlayer}
      />
    </div>
  );
};
export default VideoPlayer;
