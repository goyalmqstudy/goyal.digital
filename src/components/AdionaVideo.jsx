export default function AdionaVideo() {
  return (
    <div className="detail-video-wrapper">
      <video className="detail-video" controls preload="none" playsInline aria-label="Adiona routing optimisation dashboard demonstration" width="1108" height="720">
        <source src="../images/adiona-demo.mp4" type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </div>
  )
}
