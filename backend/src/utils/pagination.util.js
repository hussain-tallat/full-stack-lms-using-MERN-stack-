/**
 * List response formatter
 * @param {Array} data - Data array
 * @returns {Object} Formatted response
 */
export const formatListResponse = (data) => {
  return {
    success: true,
    data,
  };
};
