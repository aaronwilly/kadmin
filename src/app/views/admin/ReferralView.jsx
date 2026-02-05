import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Box, Button, Modal, styled } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import { AnimatedTree } from "react-tree-graph";
import "react-tree-graph/dist/style.css";

import "./style.css";
import { GetReferrals } from "app/common/api";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const boxStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  borderRadius: 2,
  width: "auto",
  height: "auto",
  maxHeight: "100%",
  textAlign: "center",
  padding: "10px 20px 20px",
};

const AttachmentImage = styled("img")(({ variant }) => ({
  width: "auto",
  height: "50%",
  marginRight: "4px",
  maxHeight: "60vh",
  cursor: "pointer",
}));

const DEFAULT_DEPTH = 100;
const cloneWithDepth = (object, depth = DEFAULT_DEPTH) => {
  if (depth === -1) return undefined;
  if (typeof object !== "object") return object;

  if (Array.isArray(object)) {
    return object
      .map((val) => cloneWithDepth(val, depth - 1))
      .filter((val) => val !== undefined);
  }

  const clone = {};

  for (const key in object) {
    if (typeof object["key"] === "object" && depth - 1 === -1) {
      continue;
    }

    const clonedValue = cloneWithDepth(object[key], depth - 1);

    if (clonedValue !== undefined) {
      clone[key] = clonedValue;
    }
  }

  return clone;
};

const useWindowInnerSize = () => {
  const [innerWidth, setInnerWidth] = useState(window.innerWidth);
  const [innerHeight, setInnerHeight] = useState(window.innerHeight);
  const hanldeResize = useCallback(() => {
    setInnerWidth(window.innerWidth);
    setInnerHeight(window.innerHeight);
  }, []);

  useEffect(() => {
    window.addEventListener("resize", hanldeResize);

    return () => window.removeEventListener("resize", hanldeResize);
  }, [hanldeResize]);

  return {
    innerWidth,
    innerHeight,
  };
};

export const ReferralView = () => {
  const [rootNode, setRootNode] = useState({});
  const [data, setData] = useState({});
  const [path, setPath] = useState([]);
  const [canvasWidth, setCanvasWidth] = useState(0);
  const [canvasHeight, setCanvasHeight] = useState(0);
  const [userItem, setUserItem] = useState();

  const { innerWidth, innerHeight } = useWindowInnerSize();
  const canvasWrapper = useRef(null);
  const setCanvasSize = useCallback(() => {
    const { clientWidth, clientHeight } = canvasWrapper.current ?? {};

    setCanvasWidth(clientWidth);
    setCanvasHeight(clientHeight);
  }, []);

  useEffect(setCanvasSize, [setCanvasSize]);
  useEffect(() => {
    (async () => {
      const response = await GetReferrals();
      setRootNode(cloneWithDepth(response));
      setData(cloneWithDepth(response));
      setPath([response.account ?? response.name]);
    })();
  }, []);

  useLayoutEffect(() => {
    setCanvasWidth(0);
    setCanvasHeight(0);
  }, [innerWidth, innerHeight]);

  useEffect(
    () => () => {
      let isMounted = true;

      requestAnimationFrame(() => isMounted && setCanvasSize());

      return () => (isMounted = false);
    },
    [innerWidth, innerHeight, setCanvasSize]
  );

  const changeNode = ({ node, path }) => {
    setPath(path);
    setData(node);
  };

  const findNode = (key, node = rootNode, parentPath = []) => {
    const path = [...parentPath, node.account];

    if (node.account === key) {
      return { node: cloneWithDepth(node), path };
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        const found = findNode(key, child, path);

        if (found) return found;
      }
    }
  };

  // const handleClick = (_, key) => {
  //   const user = findNode(key);
  //   if (
  //     user.path.length === 1 &&
  //     user.path[0] === undefined &&
  //     user.node.name === "All"
  //   ) {
  //     return;
  //   }
  //   setUserItem(user);
  // };

  const handleGo = (node) => {
    changeNode(node);
    setUserItem();
  };

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Admin", path: "/admin/admins" },
            { name: "Referrals" },
          ]}
        />
      </Box>

      <SimpleCard title="Referrals">
        <Box
          width="100%"
          overflow="auto"
          display="flex"
          flexGrow={1}
          minHeight="100vh"
          alignItems="stretch"
          margin={0}
        >
          <div
            style={{
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div>
              <div>
                {path.map((path) => (
                  <Button
                    variant="outlined"
                    disabled={!data.account || data.account === path}
                    key={path}
                    onClick={() => changeNode(findNode(path))}
                  >
                    {findNode(path)?.node.name ?? "All"}
                  </Button>
                ))}
              </div>
            </div>
            <div style={{ flexGrow: 1 }} ref={canvasWrapper}>
              <AnimatedTree
                labelProp="name"
                keyProp="account"
                data={data}
                width={canvasWidth}
                height={canvasHeight}
                svgProps={{ style: { backgroundColor: "lightgray" } }}
                gProps={{
                  className: "node",
                  // onClick: handleClick,
                }}
                margins={{ top: 20, bottom: 10, left: 20, right: 200 }}
              />
            </div>
          </div>
        </Box>
      </SimpleCard>
      <Modal open={!!userItem} onClose={() => setUserItem()}>
        <Box sx={boxStyle}>
          <h2>{userItem?.node?.name}</h2>
          {userItem?.node?.avatar && (
            <AttachmentImage src={userItem?.node?.avatar} loading="lazy" />
          )}
          <div style={{ textAlign: "left", padding: "10px 0" }}>
            <div>
              Referral Earned:{" "}
              <strong>${userItem?.node?.referralEarned ?? 0}</strong>
            </div>
            <div>Account: {userItem?.node?.account}</div>
          </div>
          <Button variant="contained" onClick={() => handleGo(userItem)}>
            Go
          </Button>
        </Box>
      </Modal>
    </Container>
  );
};
