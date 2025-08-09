export const emitEvent = (eventName: string, data: any) => {
  // Implement event emission logic
  console.log(`Event emitted: ${eventName}`, data);
};

export const listenToEvent = (eventName: string, callback: Function) => {
  // Implement event listening logic
  console.log(`Listening to event: ${eventName}`);
  callback();
};