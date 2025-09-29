document.addEventListener("DOMContentLoaded", async function() {
	window.ctx = new window.AudioContext() || window.webkitAudioContext();

	const osc = ctx.createOscillator();

	osc.type = "sine";
	osc.frequency.setValueAtTime(440., ctx.currentTime);


	osc.connect(ctx.destination);

	document.addEventListener("mousedown", function() {
		if (window.ctx.state === "suspended") {
			osc.start();
		}
	});
});
