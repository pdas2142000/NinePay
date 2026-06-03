const combineLoading = (...loaders: boolean[]) => loaders.some(Boolean);

export default combineLoading;
