const questions = [
    {
        question: "Which of the following properties is always true for an orthogonal matrix?",
        options: [
            "Its determinant is always zero.",
            "Its inverse equals its transpose.",
            "It is always symmetric.",
            "All eigenvalues are zero."
        ],
        answer: 1,
        explanation:
            "Orthogonal matrices satisfy AᵀA = I, which means A⁻¹ = Aᵀ. Therefore the inverse of an orthogonal matrix is equal to its transpose.",
    },
    {
        question: "What is the rank of a 3x3 identity matrix?",
        options: [
            "0",
            "1",
            "2",
            "3"
        ],
        answer: 3,
        explanation:
            "The identity matrix has full rank because all of its rows (and columns) are linearly independent, so its rank equals its size, 3.",
    },
    {
        question: "What is the determinant of a matrix with two identical rows?",
        options: [
            "1",
            "It depends on the matrix size.",
            "0",
            "It is always negative."
        ],
        answer: 2,
        explanation:
            "If two rows of a matrix are identical, the rows are linearly dependent, which makes the determinant equal to 0.",
    },
    {
        question: "Which operation describes finding the dot product of two vectors?",
        options: [
            "Multiplying corresponding components and summing the results.",
            "Subtracting one vector from another.",
            "Multiplying the magnitudes of the vectors only.",
            "Taking the cross product of the vectors."
        ],
        answer: 0,
        explanation:
            "The dot product multiplies corresponding components of two vectors and sums them: a·b = a1b1 + a2b2 + ... + anbn.",
    },
    {
        question: "A square matrix is invertible if and only if its determinant is:",
        options: [
            "Equal to 1",
            "Negative",
            "Equal to 0",
            "Nonzero"
        ],
        answer: 3,
        explanation:
            "A square matrix has an inverse only when its determinant is nonzero; a zero determinant means the matrix is singular.",
    },
    {
        question: "What are eigenvalues of a matrix A used to describe?",
        options: [
            "The scalars λ such that Av = λv for some nonzero vector v.",
            "The number of rows in A.",
            "The sum of all entries in A.",
            "The inverse of A."
        ],
        answer: 0,
        explanation:
            "Eigenvalues are the scalars λ satisfying Av = λv for a nonzero eigenvector v, capturing how A scales certain directions.",
    },
    {
        question: "What is the transpose of a matrix?",
        options: [
            "The matrix multiplied by -1.",
            "The matrix with its rows and columns swapped.",
            "The matrix raised to the power of -1.",
            "The matrix with all entries set to zero."
        ],
        answer: 1,
        explanation:
            "The transpose of a matrix is formed by swapping its rows and columns, so entry (i, j) becomes entry (j, i).",
    },
    {
        question: "A set of vectors is linearly independent if:",
        options: [
            "Every vector in the set is a unit vector.",
            "The set spans the entire vector space.",
            "None of the vectors is a linear combination of the others.",
            "The set contains the zero vector."
        ],
        answer: 2,
        explanation:
            "Linear independence means no vector in the set can be written as a linear combination of the others, i.e. only the trivial combination gives zero.",
    },
    {
        question: "What does it mean for a matrix to be symmetric?",
        options: [
            "It equals its own inverse.",
            "It equals its own transpose.",
            "All its eigenvalues are equal.",
            "Its determinant is 1."
        ],
        answer: 1,
        explanation:
            "A symmetric matrix satisfies A = Aᵀ, meaning entry (i, j) equals entry (j, i) for all i and j.",
    },
    {
        question: "What is the dimension of the null space of a matrix called?",
        options: [
            "Rank",
            "Trace",
            "Nullity",
            "Determinant"
        ],
        answer: 2,
        explanation:
            "The nullity of a matrix is the dimension of its null space, related to the rank by the rank-nullity theorem: rank + nullity = number of columns.",
    },
];

export default questions;
