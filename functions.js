const mailbox = document.querySelector('#mailbox');
const envelope = document.querySelector('#envelope');
const letter = document.querySelector('#letter');
const closeBtn = document.querySelector('#closeBtn');
const bird = document.querySelector('#bird');

let mailboxMixer = null;
let mailboxAction = null;

// Check when the mailbox is loaded
mailbox.addEventListener('model-loaded', () => {
  console.log("Mailbox model loaded!");
  
  const model = mailbox.getObject3D('mesh');
  
  if (model && model.animations && model.animations.length > 0) {
    console.log("Found animations:", model.animations.map(anim => anim.name));
    
    // Create the mixer and action but DON'T play yet
    mailboxMixer = new THREE.AnimationMixer(model);
    mailboxAction = mailboxMixer.clipAction(model.animations[0]);
    mailboxAction.setLoop(THREE.LoopOnce, 1);
    mailboxAction.clampWhenFinished = true;
    
    // Update the mixer on each frame
    mailbox.sceneEl.addEventListener('renderstart', () => {
      if (mailboxMixer) {
        const delta = mailbox.sceneEl.clock.getDelta();
        mailboxMixer.update(delta);
      }
    });
    
    console.log("Animation ready to play on click!");
  }
});

// this is to make the envelope, letter and send button show up
mailbox.addEventListener('click', () => {
  console.log("Mailbox clicked!");
  
  // Play the mailbox animation
  if (mailboxAction) {
    mailboxAction.reset();
    mailboxAction.play();
    console.log("Playing mailbox animation!");
  }
  
  envelope.setAttribute('visible', 'true');

  setTimeout(() => {
    letter.setAttribute('visible', 'true');
    closeBtn.setAttribute('visible', 'true');
  }, 1000);
});

// this is to hide the letter and the envelope when the user clicks the send button
closeBtn.addEventListener('click', () => {
  console.log("Close button clicked!");
  letter.setAttribute('visible', 'false');
  closeBtn.setAttribute('visible', 'false');

  setTimeout(() => {
    envelope.setAttribute('visible', 'false');

    // Bird is already loaded → just show and animate
    bird.setAttribute('visible', 'true');
    bird.setAttribute(
      'animation',
      'property: position; from: 0 5 -8; to: 0.6 2.7 -0.7; dur: 3000; easing: easeOutQuad'
    );
  }, 1000);
});