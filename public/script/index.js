document.addEventListener("DOMContentLoaded", async function() {
	window.ctx = new window.AudioContext() || window.webkitAudioContext();

	const osc = ctx.createOscillator();

	osc.type = "sine";
	osc.frequency.setValueAtTime(1050, ctx.currentTime);

	const lfo = ctx.createOscillator();

	lfo.type = "sine";
	lfo.frequency.setValueAtTime(0.3, ctx.currentTime);

	const lfo = ctx.createGain();
	lfo.gain.value = 550;

	lfo.connect(lfo);
	lfo.connect(osc.frequency);
	osc.connect(ctx.destination);

	document.addEventListener("mousedown", function() {
		if (window.ctx.state === "suspended") {
			osc.start();
			lfo.start();
		}
	});
});
